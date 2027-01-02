# Sealed payload for the public repo (D25, 2026-12-28). The public repo Tolerance-App/tolerance-app.github.io must not hold
# the app's files in the clear, but its iOS workflows (deploy/ios.yml) build from them. So the app's files travel as one
# sealed payload that only those workflows can open, with the private key in the public repo's Actions secret PAYLOAD_KEY.
#   python tools/payload.py seal <treedir> <public-key.pem> <file>...   (used through seal() by tools/public_tree.py)
#   python tools/payload.py open <treedir> <private-key-file>            (deploy/ios.yml, right after checkout)
# Hybrid sealing: a fresh random 32-byte AES-256-CBC key and 16-byte IV per payload encrypt a tar.gz of the sealed files;
# key+IV (48 bytes) are wrapped with the RSA public key (OAEP, openssl's default SHA-1/MGF1). The SHA-256 of the tar.gz is
# checked after decrypting, so a wrong key, a damaged file or a mismatched part stops the build. Sealing needs only the
# public key, so the private repo's deploy, tools/ios_test_push.py and local tests seal with no secret.
# Files written in <treedir>/sealed/: payload.bin (ciphertext), payload.key (wrapped key+IV), payload.sha256 (hex of the tar.gz).
# Uses only the Python standard library and the openssl command (OpenSSL 3 on ubuntu and Windows, LibreSSL or OpenSSL on
# macOS): flags limited to ones both accept (enc -K -iv, pkeyutl -pkeyopt rsa_padding_mode:oaep). Holds no secret; it ships
# in the public tree in the clear. Never prints key material.
import gzip, hashlib, io, os, shutil, subprocess, sys, tarfile

SEALED = "sealed"
PARTS = ("payload.bin", "payload.key", "payload.sha256")


def openssl():
    if os.environ.get("TOL_OPENSSL"): return os.environ["TOL_OPENSSL"]
    if os.name == "nt":
        g = r"C:\Program Files\Git\usr\bin\openssl.exe"
        if os.path.isfile(g): return g
    w = shutil.which("openssl")
    if not w: die("no openssl command found")
    return w


def die(msg):
    print("payload: " + msg, file=sys.stderr); sys.exit(1)


def run(args, data=None):
    r = subprocess.run([openssl()] + args, input=data, capture_output=True)
    if r.returncode:
        # openssl's own error text only (it never contains the key bytes, which go through stdin or files)
        die(f"openssl {args[0]} failed: {r.stderr.decode(errors='replace').strip()[:400]}")
    return r.stdout


def targz(tree, files, exe=()):
    """Deterministic tar.gz of files (paths relative to tree, '/' separators): sorted, mtime 0, owner 0, mode 644 (755 for exe)."""
    raw = io.BytesIO()
    with tarfile.open(fileobj=raw, mode="w", format=tarfile.PAX_FORMAT) as t:
        for f in sorted(set(files)):
            b = open(os.path.join(tree, f), "rb").read()
            i = tarfile.TarInfo(f); i.size = len(b); i.mtime = 0; i.uid = i.gid = 0; i.uname = i.gname = ""
            i.mode = 0o755 if f in exe else 0o644
            t.addfile(i, io.BytesIO(b))
    out = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=out, mtime=0, compresslevel=9) as g: g.write(raw.getvalue())
    return out.getvalue()


def seal(tree, files, pub, exe=()):
    """Move files (relative to tree) into tree/sealed/ as one payload. Returns the tar.gz size and its SHA-256."""
    blob = targz(tree, files, exe)
    digest = hashlib.sha256(blob).hexdigest()
    keyiv = os.urandom(48)
    d = os.path.join(tree, SEALED); os.makedirs(d, exist_ok=True)
    tmp = os.path.join(d, "payload.tgz.tmp")
    open(tmp, "wb").write(blob)
    try:
        run(["enc", "-aes-256-cbc", "-K", keyiv[:32].hex(), "-iv", keyiv[32:].hex(), "-in", tmp, "-out", os.path.join(d, "payload.bin")])
    finally:
        os.remove(tmp)
    wrapped = run(["pkeyutl", "-encrypt", "-pubin", "-inkey", pub, "-pkeyopt", "rsa_padding_mode:oaep"], data=keyiv)
    open(os.path.join(d, "payload.key"), "wb").write(wrapped)
    open(os.path.join(d, "payload.sha256"), "w", encoding="ascii", newline="\n").write(digest + "\n")
    for f in files:
        os.remove(os.path.join(tree, f))
    # remove folders the move left empty (never the tree itself or sealed/)
    for top, dirs, fs in os.walk(tree, topdown=False):
        if top != tree and not os.listdir(top) and os.path.abspath(top) != os.path.abspath(d): os.rmdir(top)
    return len(blob), digest


def open_payload(tree, key):
    d = os.path.join(tree, SEALED)
    if not os.path.isdir(d): print("payload: no sealed/ folder, nothing to open (plain tree)"); return 0
    miss = [p for p in PARTS if not os.path.isfile(os.path.join(d, p))]
    if miss: die("sealed/ is missing " + ", ".join(miss))
    if not os.path.isfile(key) or os.path.getsize(key) == 0: die("the private key file is missing or empty (is the PAYLOAD_KEY secret set?)")
    keyiv = run(["pkeyutl", "-decrypt", "-inkey", key, "-pkeyopt", "rsa_padding_mode:oaep", "-in", os.path.join(d, "payload.key")])
    if len(keyiv) != 48: die(f"unwrapped key has {len(keyiv)} bytes, want 48 (wrong PAYLOAD_KEY?)")
    blob = run(["enc", "-d", "-aes-256-cbc", "-K", keyiv[:32].hex(), "-iv", keyiv[32:].hex(), "-in", os.path.join(d, "payload.bin")])
    keyiv = None
    want = open(os.path.join(d, "payload.sha256"), encoding="ascii").read().strip()
    got = hashlib.sha256(blob).hexdigest()
    if got != want: die(f"SHA-256 of the opened payload is {got[:16]}..., sealed/payload.sha256 says {want[:16]}...: not opened")
    n = 0
    root = os.path.abspath(tree)
    with tarfile.open(fileobj=io.BytesIO(blob), mode="r:gz") as t:
        for m in t.getmembers():
            p = os.path.abspath(os.path.join(root, m.name))
            if not m.isfile() or os.path.isabs(m.name) or ".." in m.name.split("/") or not p.startswith(root + os.sep):
                die(f"refusing payload entry {m.name!r}")
            if os.path.exists(p): die(f"payload entry {m.name} would overwrite a plain file")
            os.makedirs(os.path.dirname(p), exist_ok=True)
            open(p, "wb").write(t.extractfile(m).read())
            if os.name != "nt": os.chmod(p, m.mode & 0o777)
            n += 1
    shutil.rmtree(d)
    print(f"payload: opened {n} files ({len(blob) / 1e6:.1f} MB tar.gz, SHA-256 {got[:12]}... verified)")
    return n


def main(a):
    if len(a) >= 3 and a[0] == "seal":
        size, dg = seal(a[1], a[3:], a[2]); print(f"payload: sealed {len(a) - 3} files ({size / 1e6:.1f} MB tar.gz, SHA-256 {dg[:12]}...)")
    elif len(a) == 3 and a[0] == "open":
        open_payload(a[1], a[2])
    else:
        die("usage: payload.py seal <treedir> <public-key.pem> <file>... | payload.py open <treedir> <private-key-file>")


if __name__ == "__main__":
    main(sys.argv[1:])

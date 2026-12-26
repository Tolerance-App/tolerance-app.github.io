#!/bin/bash
# Runs the screenshots build in an iOS simulator and records it (deploy/ios.yml job "shots"; macOS runner only).
# Env: OUT (artifact folder), SIM_UDID (booted or booting device), APP_PATH (built App.app), LIMIT (hard stop, s; 420),
#      EVERY (timed screenshot interval, s; 4).
# Writes to OUT: states/NN-name.png (one per state the driver announces as settled; states/index.txt = "NN name
# seconds" per shot), timed/tNNNN.png (every EVERY s, NNNN = seconds since launch,
# whatever the announcements do), session.mp4 (the whole session), app-console.log (the app's stdout/stderr, where
# Capacitor prints console lines), unified.log (the simulator's unified log filtered on TOLSHOT, a second record),
# prefs.plist (the app's UserDefaults at the end; CapacitorStorage.tol_shot holds the driver's last line), summary.txt.
# Exit 1 only when no picture at all was taken; a missing state is a warning (the timed shots still cover it).
set -uo pipefail
: "${OUT:?}" "${SIM_UDID:?}" "${APP_PATH:?}"
LIMIT=${LIMIT:-420}
EVERY=${EVERY:-4}
U=$SIM_UDID
mkdir -p "$OUT/states" "$OUT/timed"
say() { echo "[$(date +%H:%M:%S)] $*"; }

xcrun simctl bootstatus "$U" -b || { echo "::error::simulator $U did not boot"; exit 1; }
xcrun simctl status_bar "$U" override --time "9:41" --dataNetwork wifi --wifiMode active --wifiBars 3 \
  --cellularMode active --cellularBars 4 --batteryState charged --batteryLevel 100 \
  || echo "::warning::status bar override failed (clock not fixed)"
xcrun simctl ui "$U" appearance dark || true   # the app follows its own theme; this keeps the system chrome dark too

BUNDLE=$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "$APP_PATH/Info.plist") || { echo "::error::no bundle id in $APP_PATH"; exit 1; }
say "bundle $BUNDLE"
if ! xcrun simctl install "$U" "$APP_PATH"; then
  # unsigned build refused: sign it ad hoc (no identity, no keys) and try once more
  echo "::warning::install failed; retrying with an ad-hoc signature"
  codesign --force --deep --sign - --timestamp=none "$APP_PATH" && xcrun simctl install "$U" "$APP_PATH" \
    || { echo "::error::could not install $APP_PATH"; exit 1; }
fi

xcrun simctl spawn "$U" log stream --level debug --style compact \
  --predicate 'eventMessage CONTAINS "TOLSHOT"' > "$OUT/unified.log" 2>&1 &
LOGPID=$!
xcrun simctl io "$U" recordVideo --codec=h264 --force "$OUT/session.mp4" > "$OUT/video.log" 2>&1 &
VIDPID=$!
sleep 2
# --console-pty: the app's stdout is a terminal, so Swift print() is line-buffered and lines arrive as they happen
SIMCTL_CHILD_NSUnbufferedIO=YES xcrun simctl launch --console-pty --terminate-running-process "$U" "$BUNDLE" \
  > "$OUT/app-console.log" 2>&1 &
APPPID=$!
say "launched (console pid $APPPID, video pid $VIDPID)"

PLIST=""
latest() {   # newest "TOLSHOT|NN|name|settled" from stdout or the Preferences mirror, whichever is further on
  local a b
  a=$(grep -aoE 'TOLSHOT\|[0-9]{2}\|[a-z0-9-]+\|settled' "$OUT/app-console.log" 2>/dev/null | tail -1)
  if [ -z "$PLIST" ]; then
    local d; d=$(xcrun simctl get_app_container "$U" "$BUNDLE" data 2>/dev/null) && PLIST="$d/Library/Preferences/$BUNDLE.plist"
  fi
  b=""
  [ -n "$PLIST" ] && [ -f "$PLIST" ] && b=$(/usr/libexec/PlistBuddy -c "Print :CapacitorStorage.tol_shot" "$PLIST" 2>/dev/null | grep -aoE 'TOLSHOT\|[0-9]{2}\|[a-z0-9-]+\|settled')
  if [ -n "$a" ] && [ -n "$b" ]; then
    [ "$(echo "$b" | cut -d'|' -f2)" \> "$(echo "$a" | cut -d'|' -f2)" ] && echo "$b" || echo "$a"
  else
    echo "${a:-$b}"
  fi
}
shot() { xcrun simctl io "$U" screenshot --type=png "$1" > /dev/null 2>&1; }

T0=$(date +%s); last=""; next=0; seen=0; why="limit"
while :; do
  now=$(( $(date +%s) - T0 ))
  s=$(latest)
  if [ -n "$s" ] && [ "$s" != "$last" ]; then
    last=$s
    idx=$(echo "$s" | cut -d'|' -f2); name=$(echo "$s" | cut -d'|' -f3)
    if [ "$name" = done ]; then why="done"; say "driver finished at ${now}s"; break; fi
    shot "$OUT/states/$idx-$name.png" && seen=$((seen + 1)) && say "state $idx $name at ${now}s" \
      && echo "$idx $name $now" >> "$OUT/states/index.txt"
  fi
  if [ "$now" -ge "$next" ]; then shot "$OUT/timed/t$(printf %04d "$now").png"; next=$((now + EVERY)); fi
  if [ "$now" -ge "$LIMIT" ]; then echo "::warning::hard limit ${LIMIT}s reached before the driver said done"; break; fi
  if ! kill -0 "$APPPID" 2>/dev/null; then
    echo "::warning::the app's console process ended at ${now}s (app quit or crashed?)"; why="app-ended"
    shot "$OUT/timed/t$(printf %04d "$now")-end.png"; break
  fi
  sleep 0.5
done
shot "$OUT/final.png"

kill -INT "$VIDPID" 2>/dev/null; wait "$VIDPID" 2>/dev/null   # SIGINT lets recordVideo finish the file
xcrun simctl terminate "$U" "$BUNDLE" > /dev/null 2>&1 || true
kill "$APPPID" "$LOGPID" 2>/dev/null; wait "$APPPID" "$LOGPID" 2>/dev/null
[ -n "$PLIST" ] && [ -f "$PLIST" ] && plutil -convert xml1 -o "$OUT/prefs.plist" "$PLIST" 2>/dev/null

plan=$(grep -aoE 'TOLSHOTPLAN\|[a-z0-9,-]+' "$OUT/app-console.log" | head -1 | cut -d'|' -f2)
{
  echo "stopped: $why after $(( $(date +%s) - T0 ))s; limit ${LIMIT}s"
  echo "state screenshots: $seen; timed screenshots: $(ls "$OUT/timed" | wc -l | tr -d ' ')"
  echo "TOLSHOT lines in app stdout: $(grep -ac 'TOLSHOT' "$OUT/app-console.log")"
  echo "TOLSHOT lines in unified log: $(grep -ac 'TOLSHOT' "$OUT/unified.log")"
  echo "Preferences mirror (last): $( [ -f "$OUT/prefs.plist" ] && /usr/libexec/PlistBuddy -c 'Print :CapacitorStorage.tol_shot' "$OUT/prefs.plist" 2>/dev/null || echo none)"
  if [ -n "$plan" ]; then
    miss=""
    for n in ${plan//,/ }; do ls "$OUT/states/"*"-$n.png" > /dev/null 2>&1 || miss="$miss $n"; done
    echo "planned states: $plan"; echo "states with no screenshot:${miss:- none}"
  else
    echo "no TOLSHOTPLAN line in app stdout (console route not working; see timed/ and the Preferences mirror)"
  fi
  echo "driver errors and notes:"; grep -aoE 'TOLSHOT-(ERR|NOTE|BLOCK)[^[:cntrl:]]*' "$OUT/app-console.log" | sed 's/^/  /'
} | tee "$OUT/summary.txt"
[ -n "${GITHUB_STEP_SUMMARY:-}" ] && { echo '```'; cat "$OUT/summary.txt"; echo '```'; } >> "$GITHUB_STEP_SUMMARY"

total=$(( seen + $(ls "$OUT/timed" | wc -l) ))
[ "$total" -gt 0 ] || { echo "::error::no screenshot was taken"; exit 1; }
exit 0

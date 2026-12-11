/* ===== v294 (2026-12-08): delete account tells subscribers that Apple keeps billing =====
   Apple, "Offering account deletion in your app": people with an auto-renewable subscription must be told billing
   continues through Apple and asked to cancel first. Seth: "dont build unless apple wants it. If they do build it."
   1. On the delete sheet, only for someone with an active subscription: a notice and a Manage subscription button.
      Deleting still works without cancelling. */
try{FB.ver="b294"}catch(e){}
function sub294(){try{return own291()}catch(e){return false}}
try{const _ds294=del136Sheet;del136Sheet=function(){const r=_ds294.apply(this,arguments);try{
 const i=document.getElementById("del136in");
 if(i&&sub294()&&!document.getElementById("del294"))(i.previousElementSibling||i).insertAdjacentHTML("beforebegin",
  `<div id="del294" style="margin-bottom:18px"><p class="body"><b>Your subscription is not cancelled by deleting.</b> Apple keeps billing you until you cancel it. Cancel it first.</p><button type="button" class="btn ghost" onclick="manage291()">Manage subscription</button></div>`)}catch(e){}return r}}catch(e){}
try{TF48.unshift({b:"b294",k:"delsub294",t:"Delete account warns subscribers",c:"With a subscription active, open Delete my account: it should say Apple keeps billing and offer Manage subscription. Press Cancel.",go:["settings"]})}catch(e){}

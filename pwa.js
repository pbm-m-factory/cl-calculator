"use strict";
(function(){
  let deferred=null;
  const install=document.getElementById("install-app");
  const help=document.getElementById("install-help");
  const status=document.getElementById("offline-status");
  function installed(){return matchMedia("(display-mode: standalone)").matches || navigator.standalone===true;}
  function refresh(){
    if(install)install.hidden=installed()||!deferred;
    if(help)help.hidden=installed()||!!deferred;
  }
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;refresh();});
  window.addEventListener("appinstalled",()=>{deferred=null;refresh();});
  install?.addEventListener("click",async()=>{
    if(!deferred)return;
    const prompt=deferred;deferred=null;
    try{await prompt.prompt();await prompt.userChoice;}catch(e){/* fallback instructions remain available */}
    refresh();
  });
  refresh();
  if(location.protocol==="file:"){
    if(status)status.textContent="Local copy · no internet needed. To install, use the hosted website.";
    if(help)help.hidden=true;return;
  }
  if(!("serviceWorker" in navigator)||!window.isSecureContext){
    if(status)status.textContent="Offline installation requires a supported browser and HTTPS.";return;
  }
  navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{
    if(status)status.textContent="Ready for offline use on this device.";
  }).catch(()=>{if(status)status.textContent="Offline cache unavailable; you can still use the calculator online.";});
})();

// Keep the clock vertically centred when iOS returns from landscape to portrait.
(function syncViewportHeight() {
  let raf = 0;
  const measure = () => {
    // visualViewport is more reliable on iOS when the screen rotates or browser chrome changes.
    const height = window.visualViewport?.height || window.innerHeight || document.documentElement.clientHeight;
    if (height > 0) document.documentElement.style.setProperty("--app-height", `${Math.round(height)}px`);
    // Force layout after the new viewport height has been applied.
    document.body.getBoundingClientRect();
  };
  const update = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => requestAnimationFrame(measure));
  };
  const settleAfterRotation = () => {
    update();
    // iOS can report the old height briefly; re-measure as its rotation animation settles.
    [120, 300, 600, 900].forEach(delay => setTimeout(update, delay));
  };
  window.addEventListener("resize", update, { passive: true });
  window.visualViewport?.addEventListener("resize", update, { passive: true });
  window.addEventListener("orientationchange", settleAfterRotation, { passive: true });
  window.addEventListener("pageshow", settleAfterRotation);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) settleAfterRotation(); });
  update();
})();

const API="https://mempool.space/api",HALVING_INTERVAL=210000,$=id=>document.getElementById(id);
function fmtInt(n){return Number(n).toLocaleString("en-US",{maximumFractionDigits:0})}
function fmtPrice(n){return Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function fmtAge(seconds){if(!Number.isFinite(seconds)||seconds<0)return"--:--";const mins=Math.floor(seconds/60),hrs=Math.floor(mins/60);return hrs>0?`${hrs}h ${mins%60}m`:`${mins}m ${Math.floor(seconds%60)}s`}
async function getJSON(path){const r=await fetch(`${API}${path}`,{cache:"no-store"});if(!r.ok)throw Error(`API ${r.status}`);return r.json()}
const previousDisplays=new Map();
function renderFlap(id,value){const el=$(id),next=String(value),prev=previousDisplays.get(id),old=prev==null?[]:[...prev];el.replaceChildren();[...next].forEach((ch,i)=>{const tile=document.createElement("span"),punct=!/[0-9]/.test(ch);tile.className=`flap-char${punct?" punct":""}`;tile.textContent=ch;if(!punct&&old[i]!==undefined&&old[i]!==ch){tile.classList.add("flip");tile.addEventListener("animationend",()=>tile.classList.remove("flip"),{once:true})}el.appendChild(tile)});previousDisplays.set(id,next)}
let blockTimestamp=null;
async function updatePrice(){const p=await getJSON("/v1/prices"),usd=Number(p.USD);if(!Number.isFinite(usd)||usd<=0)throw Error("Price unavailable");renderFlap("price",`$${fmtPrice(usd)}`);renderFlap("sats",fmtInt(1e8/usd));$("price-updated").textContent="MARKET PRICE · USD"}
async function updateNetwork(){const [raw,fees,hash,blocks]=await Promise.all([getJSON("/blocks/tip/height"),getJSON("/v1/fees/recommended"),getJSON("/v1/mining/hashrate/3d"),getJSON("/blocks")]);const height=Number(raw);if(!Number.isFinite(height))throw Error("Block height unavailable");renderFlap("block-height",fmtInt(height));const next=(Math.floor(height/HALVING_INTERVAL)+1)*HALVING_INTERVAL;renderFlap("halving",fmtInt(next-height));const hr=Number(hash.currentHashrate);renderFlap("hashrate",Number.isFinite(hr)&&hr>0?`${(hr/1e18).toFixed(0)} EH/s`:"N/A");const fee=Number(fees.fastestFee);renderFlap("fee",Number.isFinite(fee)?`${fmtInt(fee)} sat/vB`:"N/A");const latest=Array.isArray(blocks)&&blocks.length?blocks[0]:null;blockTimestamp=latest&&Number(latest.timestamp)?Number(latest.timestamp):null;updateBlockAge()}
function updateBlockAge(){$("block-age").textContent=blockTimestamp?`LAST BLOCK · ${fmtAge(Date.now()/1000-blockTimestamp)} AGO`:"LAST BLOCK · -- AGO"}
function markOnline(ok,msg=""){document.querySelector(".live").classList.toggle("offline",!ok);$("connection").textContent=ok?"LIVE NETWORK":"DATA DELAYED";$("error").textContent=msg}
async function refreshAll(){let count=0;const errors=[];try{await updatePrice();count++}catch(e){errors.push("Price feed unavailable")}try{await updateNetwork();count++}catch(e){errors.push("Network feed unavailable")}if(count)$("last-refresh").textContent=`UPDATED ${new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}`;markOnline(count===2,errors.join(" · "))}
refreshAll();setInterval(refreshAll,60000);setInterval(updateBlockAge,1000);
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
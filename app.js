const API = "https://mempool.space/api";
const HALVING_INTERVAL = 210000;
const $ = (id) => document.getElementById(id);

function fmtInt(n) {
  return Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
}
function fmtPrice(n) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtAge(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
  const mins = Math.floor(seconds / 60);
  const hrs = Math.floor(mins / 60);
  if (hrs > 0) return `${hrs}h ${mins % 60}m`;
  return `${mins}m ${Math.floor(seconds % 60)}s`;
}
async function getJSON(path) {
  const response = await fetch(`${API}${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`API ${response.status}`);
  return response.json();
}

let price = null;
let blockTimestamp = null;
let lastSuccessful = null;

async function updatePrice() {
  const prices = await getJSON("/v1/prices");
  const usd = Number(prices.USD);
  if (!Number.isFinite(usd) || usd <= 0) throw new Error("Price unavailable");
  price = usd;
  $("price").textContent = `$${fmtPrice(usd)}`;
  $("sats").textContent = fmtInt(100000000 / usd);
  $("price-updated").textContent = "MARKET PRICE · USD";
}
async function updateNetwork() {
  const [heightRaw, fees, hashData, blocks] = await Promise.all([
    getJSON("/blocks/tip/height"),
    getJSON("/v1/fees/recommended"),
    getJSON("/v1/mining/hashrate/3d"),
    getJSON("/blocks")
  ]);
  const height = Number(heightRaw);
  if (!Number.isFinite(height)) throw new Error("Block height unavailable");
  $("block-height").textContent = fmtInt(height);
  const nextHalving = (Math.floor(height / HALVING_INTERVAL) + 1) * HALVING_INTERVAL;
  $("halving").textContent = fmtInt(nextHalving - height);

  const hashrate = Number(hashData.currentHashrate);
  if (Number.isFinite(hashrate) && hashrate > 0) {
    $("hashrate").textContent = `${(hashrate / 1e18).toFixed(0)} EH/s`;
  } else {
    $("hashrate").textContent = "N/A";
  }

  const fastFee = Number(fees.fastestFee);
  $("fee").textContent = Number.isFinite(fastFee) ? `${fmtInt(fastFee)} sat/vB` : "N/A";

  const latest = Array.isArray(blocks) && blocks.length ? blocks[0] : null;
  blockTimestamp = latest && Number(latest.timestamp) ? Number(latest.timestamp) : null;
  updateBlockAge();
}
function updateBlockAge() {
  $("block-age").textContent = blockTimestamp
    ? `LAST BLOCK · ${fmtAge(Date.now() / 1000 - blockTimestamp)} AGO`
    : "LAST BLOCK · -- AGO";
}
function markOnline(ok, message = "") {
  const live = document.querySelector(".live");
  live.classList.toggle("offline", !ok);
  $("connection").textContent = ok ? "LIVE NETWORK" : "DATA DELAYED";
  $("error").textContent = message;
}
async function refreshAll() {
  let successes = 0;
  const errors = [];
  try { await updatePrice(); successes++; } catch (e) { errors.push("Price feed unavailable"); }
  try { await updateNetwork(); successes++; } catch (e) { errors.push("Network feed unavailable"); }
  if (successes) {
    lastSuccessful = Date.now();
    $("last-refresh").textContent = `UPDATED ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
  }
  markOnline(successes === 2, errors.join(" · "));
}
refreshAll();
setInterval(refreshAll, 60_000);
setInterval(updateBlockAge, 1_000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

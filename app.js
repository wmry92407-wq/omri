const API_URL = "https://bymykel.github.io/CSGO-API/api/en/skins.json";
const WEAR_GRADES = ["FACTORY NEW", "MINIMAL WEAR", "FIELD-TESTED", "WELL-WORN", "BATTLE-SCARRED"];
const grid = document.querySelector("#product-grid");
const statusEl = document.querySelector("#status");
const emptyEl = document.querySelector("#empty-state");
const searchEl = document.querySelector("#search");
const minEl = document.querySelector("#min-price");
const maxEl = document.querySelector("#max-price");
const wearEl = document.querySelector("#wear-filter");
const countEl = document.querySelector("#inventory-count");
const resultsEl = document.querySelector("#results-label");
let inventory = [];

function hashText(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return hash >>> 0;
}
function getWear(item, index) {
  const raw = item.wear?.name || item.wear || item.condition || "";
  const normalized = String(raw).toUpperCase().replaceAll("_", " ").replaceAll("-", " ");
  const found = WEAR_GRADES.find(grade => normalized.includes(grade.replaceAll("-", " ")));
  if (found) return found;
  const suffix = String(item.name || "").toUpperCase();
  const fromName = WEAR_GRADES.find(grade => suffix.includes(grade.replaceAll("-", " ")));
  if (fromName) return fromName;
  return WEAR_GRADES[hashText(String(item.id || item.name || index)) % WEAR_GRADES.length];
}
function getWeapon(item) {
  return item.weapon?.name || item.weapon || item.category?.name || item.category || "CS2 SKIN";
}
function normalizeItem(item, index) {
  const name = item.name || item.title || "Unknown Finish";
  const key = String(item.id || name) + "-" + index;
  const seed = hashText(key);
  const originalPrice = 18 + (seed % 2480) / 10;
  const discount = [5, 10, 12, 15, 20, 25, 30][seed % 7];
  const image = item.image || item.image_url || "";
  return {
    id: key,
    name,
    weapon: getWeapon(item),
    image,
    wear: getWear(item, index),
    originalPrice: Math.round(originalPrice * 10) / 10,
    discount,
    price: Math.round(originalPrice * (1 - discount / 100) * 10) / 10
  };
}
function money(value) {
  return new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS", maximumFractionDigits: 2 }).format(value);
}
function wearClass(wear) {
  return wear.toLowerCase().replaceAll(" ", "-");
}
function render() {
  const query = searchEl.value.trim().toLowerCase();
  const min = minEl.value === "" ? 0 : Number(minEl.value);
  const max = maxEl.value === "" ? Infinity : Number(maxEl.value);
  const wear = wearEl.value;
  const filtered = inventory.filter(item => {
    const matchesSearch = (item.name + " " + item.weapon).toLowerCase().includes(query);
    return matchesSearch && item.price >= min && item.price <= max && (wear === "all" || item.wear === wear);
  });
  grid.innerHTML = filtered.map(item => `
    <article class="product-card">
      <div class="product-image">
        <span class="discount-tag">-${item.discount}%</span>
        ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend','<span class=&quot;image-placeholder&quot;>CS2 SKIN</span>')">` : '<span class="image-placeholder">CS2 SKIN</span>'}
      </div>
      <div class="card-info">
        <div class="weapon-type">${escapeHtml(item.weapon)}</div>
        <h3 class="skin-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
        <div class="wear-row"><span class="wear-label">WEAR CONDITION</span><span class="wear-value ${wearClass(item.wear)}">${item.wear}</span></div>
        <div class="price-row"><div><div class="price-current">${money(item.price)} <span class="price-old">${money(item.originalPrice)}</span></div><div class="price-note">DEMO PRICE · ILS</div></div></div>
      </div>
    </article>`).join("");
  countEl.textContent = `${filtered.length.toLocaleString("en-US")} / ${inventory.length.toLocaleString("en-US")} ITEMS`;
  resultsEl.textContent = query || wear !== "all" || min > 0 || max !== Infinity ? "FILTERED RESULTS" : "ALL ITEMS";
  emptyEl.hidden = filtered.length !== 0;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
async function loadInventory() {
  try {
    statusEl.hidden = false;
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("The CS2 item catalogue could not be reached.");
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Unexpected catalogue format.");
    inventory = data.map(normalizeItem);
    statusEl.hidden = true;
    render();
  } catch (error) {
    statusEl.textContent = "Could not load the CS2 catalogue. Check your internet connection and refresh the page.";
    countEl.textContent = "CATALOGUE UNAVAILABLE";
    console.error(error);
  }
}
[searchEl, minEl, maxEl, wearEl].forEach(control => control.addEventListener("input", render));
wearEl.addEventListener("change", render);
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchEl.value = "";
  minEl.value = "0";
  maxEl.value = "";
  wearEl.value = "all";
  render();
});
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchEl.focus();
  }
});
loadInventory();
const groups = document.querySelectorAll("[data-group]");
const tabs = document.querySelectorAll("nav a");
const search = document.querySelector('input[type="search"]');
const empty = document.querySelector(".empty");
const mode = document.querySelector(".mode");
const root = document.documentElement;

function updateAppearance() {
  const dark = root.dataset.mode === "dark";
  const label = dark ? "切换到浅色模式" : "切换到深色模式";
  mode.title = label;
  mode.setAttribute("aria-label", label);
  document.querySelectorAll(".theme img").forEach(img => {
    img.src = img.src.replace(/-(dark|light)\.png$/, dark ? "-dark.png" : "-light.png");
  });
}

mode.addEventListener("click", () => {
  root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
  try { localStorage.setItem("nk-appearance", root.dataset.mode); } catch {}
  updateAppearance();
});

function filterProjects() {
  const active = document.querySelector("[data-group]:not([hidden])");
  const query = search.value.toLowerCase().trim();
  let count = 0;
  for (const card of active.querySelectorAll(".card")) {
    const text = card.textContent + " " + (card.dataset.keywords || "");
    card.hidden = !text.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  empty.hidden = count > 0;
  document.querySelector('[role="status"]').textContent =
    "找到 " + count + " 款" + active.getAttribute("aria-label");
}

function selectGroup() {
  const name = location.hash === "#themes" ? "themes" : "plugins";
  for (const group of groups) {
    group.hidden = group.dataset.group !== name;
  }
  for (const tab of tabs) {
    if (tab.hash === "#" + name) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  search.value = "";
  search.placeholder = name === "themes" ? "搜索主题" : "搜索插件";
  search.setAttribute("aria-label", search.placeholder);
  filterProjects();
}

for (const tab of tabs) {
  const group = document.querySelector('[data-group="' + tab.hash.slice(1) + '"]');
  tab.querySelector(".count").textContent = group.querySelectorAll(".card").length;
}

search.addEventListener("input", filterProjects);
empty.querySelector("button").addEventListener("click", () => {
  search.value = "";
  filterProjects();
  search.focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !event.ctrlKey && !event.altKey && !event.metaKey && event.target !== search) {
    event.preventDefault();
    search.focus();
  }
});
window.addEventListener("hashchange", selectGroup);
selectGroup();
updateAppearance();
mode.hidden = false;
document.querySelector(".toolbar").hidden = false;

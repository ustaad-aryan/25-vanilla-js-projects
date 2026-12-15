import {
  insertMenuBtns,
  insertMenuItems,
  filterDataByCateogry,
  getUnqCategories,
} from "./utils";
const menuContainer = document.getElementById("menu-container");
const menuBtns = menuContainer?.querySelector(".menu-buttons");
const menuBody = menuContainer?.querySelector(".menu-body");
if (!menuBtns || !menuBody) throw new Error("dom element not selected");
window.addEventListener("DOMContentLoaded", () => {
  insertMenuBtns(menuBtns, getUnqCategories());
  insertMenuItems(menuBody, filterDataByCateogry("all"));
});
menuBtns.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const cat = event.target.dataset.category;
  if (!cat) return;
  insertMenuItems(menuBody, filterDataByCateogry(cat));
});

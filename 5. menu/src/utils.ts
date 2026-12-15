import data from "./data";
import type { MenuItem } from "./types";
import { menuBtnComponent, menuItemComponent } from "./components";
function getCategories(data: MenuItem[]): string[] {
  return data.map((el) => el.category);
}
export function getUnqCategories(item: MenuItem[] = data): string[] {
  let unqBtns = new Set(getCategories(item));
  return [...unqBtns];
}

export function filterDataByCateogry(
  category: string,
  items: MenuItem[] = data,
): MenuItem[] {
  if (category === "all") return items;
  return items.filter((el) => el.category === category);
}

export function insertMenuBtns(menuBtns: Element, categories: string[]) {
  menuBtns.innerHTML =
    menuBtnComponent("all") +
    categories
      .map((el) => {
        return menuBtnComponent(el);
      })
      .join("");
}
export function insertMenuItems(menuBody: Element, item: MenuItem[]) {
  menuBody.innerHTML = item
    .map((el) => {
      return menuItemComponent(el);
    })
    .join("");
}

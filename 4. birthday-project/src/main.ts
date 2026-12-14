import d from "./data";
let data = d;
const bdayContainer = document.getElementById("bday-container");
const countDisplay = document.getElementById("bday-count");
const clrBtn = document.getElementById("clr-btn");
import type { BdayItem } from "./types";

// handleClear
clrBtn?.addEventListener("click", function () {
  data = [];
  updateDOM();
});

function showCount(count: number = data.length) {
  if (countDisplay) countDisplay.innerText = String(count);
}

function insertData(newData: BdayItem[] = data) {
  if (bdayContainer)
    bdayContainer.innerHTML = newData
      .map((el, idx) => {
        return `<div class="bday-item flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-md transition-shadow duration-200 hover:shadow-lg">
      <div class="image h-16 w-16 shrink-0 overflow-hidden rounded-full">
        <img class="h-full w-full object-cover" src="${el.image}" alt="${el.name}">
      </div>
      <div class="description flex-1">
        <p class="name text-lg font-semibold text-gray-900">${el.name}</p>
        <p class="age text-sm text-gray-500">Age: ${el.age}</p>
      </div>
      <button type="button" class="remove-btn rounded-lg border border-red-200 px-3 py-1 text-sm font-medium text-red-600 transition-colors hover:bg-red-50" data-index="${idx}">Remove</button>
    </div>`;
      })
      .join("");
}

function updateDOM() {
  insertData();
  showCount();
}

window.addEventListener("DOMContentLoaded", () => {
  updateDOM();
});
bdayContainer?.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const removeBtn = event.target;
  if (removeBtn.classList.contains("remove-btn")) {
    const removeIdx = Number(removeBtn.dataset.index);
    const newData = data.filter((el, idx) => idx != removeIdx);
    data = newData;
    updateDOM();
  }
});

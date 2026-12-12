import { hexValues } from "./constants";
const generateBtn = document.querySelector<HTMLButtonElement>("#generate-btn");
const displayColor = document.querySelector<HTMLDivElement>("#display-color");
const htmlBody = document.querySelector<HTMLBodyElement>("body");
function generateHexColor(): string {
  let str = "#";
  for (let i = 0; i < 6; i++) {
    let randomNum = Math.floor(Math.random() * 16);
    str += hexValues[randomNum];
  }
  return str;
}
function applyColor() {
  console.log("click");
  let hexColor = generateHexColor();
  if (displayColor) {
    displayColor.innerText = hexColor;
  }
  if (htmlBody) {
    htmlBody.style.backgroundColor = hexColor;
  }
}
window.addEventListener("load", applyColor);
generateBtn?.addEventListener("click", applyColor);

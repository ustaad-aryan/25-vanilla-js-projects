import data from "./data";

// console.log(data.length);
function paragraphComponent(para: string) {
  return `<p class="rounded-xl border border-slate-200 bg-slate-50 p-5 leading-7 text-slate-700">${para}</p>`;
}
const inputForm = document.getElementById("input-form") as HTMLFormElement;
const generatedParas = document.querySelector(
  ".generated-paras",
) as HTMLDivElement;

inputForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(inputForm);
  const inputValue = Number(
    Object.fromEntries(formData.entries())["para-input"],
  );
  const newData = data.slice(data.length - inputValue);

  generatedParas.innerHTML = newData
    .map((el) => paragraphComponent(el))
    .join("");
});

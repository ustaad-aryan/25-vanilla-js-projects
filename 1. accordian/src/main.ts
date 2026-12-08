const accodCon = document.getElementById("accordian-container");
const allAccodBody = document.querySelectorAll(".accordian-body");
function hideAll(currBody: Element | undefined) {
  allAccodBody?.forEach((el) => {
    if (el === currBody) return;
    el.classList.remove("show-content");
  });
}
accodCon?.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const accodItem = event.target.closest(".accordian-item");
  const accodBody = accodItem?.children[1];
  hideAll(accodBody);
  accodBody?.classList.toggle("show-content");
  // console.log(accodBody);
});

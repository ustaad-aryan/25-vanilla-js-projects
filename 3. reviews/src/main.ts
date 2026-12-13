import reviews from "./data";
import { reviewItem } from "./utils";
const reviewContainer = document.getElementById(
  "review-container",
) as HTMLDivElement | null;
let count = 0;
function injectReview(count: number) {
  if (reviewContainer) {
    reviewContainer.innerHTML = reviewItem(reviews[count]);
  }
}
injectReview(count);
reviewContainer?.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const prevBtn = event.target.classList.contains("prev");
  const nextBtn = event.target.classList.contains("next");
  if (prevBtn) {
    count--;
    if (count < 0) count = reviews.length - 1;
    injectReview(count);
  }
  if (nextBtn) {
    count++;
    count = count % reviews.length;
    injectReview(count);
  }
});

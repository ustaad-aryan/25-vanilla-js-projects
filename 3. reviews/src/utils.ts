export function reviewItem({
  id,
  name,
  job,
  image,
  text,
}: {
  id: number;
  name: string;
  job: string;
  image: string;
  text: string;
}) {
  return `<div class="review-item review-item-${id} mx-auto flex max-w-md flex-col items-center rounded-2xl bg-white p-6 text-center shadow-lg" >
      <div class="profile-img mb-4">
        <img class="h-24 w-24 rounded-full object-cover ring-4 ring-gray-100" src='${image}' alt='${name}'>
      </div>
      <div class="details mb-3">
        <div class='name text-lg font-bold text-gray-900'>${name}</div>
        <div class='designation mt-1 text-sm font-medium uppercase tracking-wide text-emerald-600'>${job}</div>
      </div>
      <div class="description mb-5 text-sm leading-relaxed text-gray-600">${text}</div>
      <div class="controls flex gap-3">
        <button class="prev rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100">prev</button>
        <button class="next rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">next</button>
      </div>
    </div>`;
}

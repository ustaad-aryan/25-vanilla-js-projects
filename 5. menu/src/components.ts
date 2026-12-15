import type { MenuItem } from "./types";
export function menuBtnComponent(el: string) {
  return `<button
    data-category='${el}'
    class='rounded-full border border-amber-600 px-4 py-2 text-sm font-semibold capitalize text-amber-700 transition-colors duration-200 hover:bg-amber-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2'
  >${el}</button>`;
}
export function menuItemComponent(el: MenuItem) {
  return `<article class='group relative flex h-auto w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'>
      <div class='h-[230px] w-full shrink-0 overflow-hidden bg-amber-50'>
        <img
          src='${el.img}'
          alt='${el.title}'
          class='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
        />
      </div>
      <div class='flex flex-1 flex-col p-5'>
        <span class='mb-3 w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700'>${el.category}</span>
        <div class='flex items-start justify-between gap-4'>
          <h3 class='text-lg font-bold capitalize text-slate-900'>${el.title}</h3>
          <span class='shrink-0 rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-700'>$${el.price}</span>
        </div>
        <p class='mt-3 text-sm leading-relaxed text-slate-600'>${el.desc}</p>
      </div>
    </article>`;
}

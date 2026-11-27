// Search, filter and sort logic for the deal list. Pure functions over the deal data.

import { percentOff, saving } from './format.js';
import { dealScore } from './verdict.js';

export const categoriesOf = (deals) => [...new Set(deals.map((d) => d.category))].sort();
export const storesOf = (deals) => [...new Set(deals.map((d) => d.store))].sort();

export const SORTS = {
  score: { label: 'Best deal score', by: (a, b, all) => dealScore(b, all) - dealScore(a, all) },
  discount: { label: 'Biggest % off', by: (a, b) => percentOff(b) - percentOff(a) },
  saving: { label: 'Biggest $ saving', by: (a, b) => saving(b) - saving(a) },
  priceAsc: { label: 'Price: low to high', by: (a, b) => a.price - b.price },
  priceDesc: { label: 'Price: high to low', by: (a, b) => b.price - a.price },
  // Newest price check first: the checked stamps are ISO strings, so plain
  // string order is time order.
  recent: { label: 'Recently checked', by: (a, b) => (a.checked < b.checked ? 1 : a.checked > b.checked ? -1 : 0) },
};

export function applyFilters(deals, state) {
  // A hand-typed hash can carry anything: a missing query reads as empty, and
  // a non-numeric discount floor (off=abc) reads as no floor instead of NaN
  // quietly switching the discount filter off.
  const q = (state.query || '').trim().toLowerCase();
  const minOff = Number.isFinite(state.minOff) && state.minOff > 0 ? state.minOff : 0;
  const shown = deals.filter((d) => {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (percentOff(d) < minOff) return false;
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = SORTS[state.sort] || SORTS.score;
  return shown.sort((a, b) => sort.by(a, b, deals));
}

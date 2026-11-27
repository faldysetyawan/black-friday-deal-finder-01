// The "is it really a deal" signal. Computed only from the two recorded prices and,
// when the same product was checked at more than one store, from those prices too.

import { percentOff, usd } from './format.js';

export function siblings(deal, all) {
  if (!deal.compareGroup) return [];
  return all.filter((d) => d.compareGroup === deal.compareGroup && d.id !== deal.id);
}

export function verdictFor(deal, all) {
  const off = percentOff(deal);
  const sibs = siblings(deal, all);
  const cheapest = sibs.length > 0 && sibs.every((s) => deal.price <= s.price);
  let tier, label;
  if (off >= 50) { tier = 'true-low'; label = 'True low'; }
  else if (off >= 35) { tier = 'strong'; label = 'Strong price'; }
  else if (off >= 20) { tier = 'solid'; label = 'Solid discount'; }
  else { tier = 'routine'; label = 'Routine sale'; }
  const evidence = [`${off}% below the ${usd(deal.was)} usual price`];
  if (sibs.length > 0) {
    evidence.push(
      cheapest
        ? `cheapest of ${sibs.length + 1} stores checked`
        : `${usd(Math.min(...sibs.map((s) => s.price)))} at ${sibs.reduce((a, b) => (a.price <= b.price ? a : b)).store}`,
    );
  }
  return { tier, label, evidence: evidence.join(' · '), cheapest };
}

// A 0–100 score for sorting: mostly the discount, a little for dollars saved,
// a bonus when this store is the cheapest of the stores checked.
export function dealScore(deal, all) {
  const off = percentOff(deal);
  const dollars = Math.min(20, Math.round((deal.was - deal.price) / 25));
  const v = verdictFor(deal, all);
  return Math.min(100, off + dollars + (v.cheapest ? 8 : 0));
}

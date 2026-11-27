// HTML builders for the home board, the filter bar, each deal card and a deal's own page.

import { checkedLabel, escapeHtml, percentOff, saving, usd } from './format.js';
import { categoriesOf, SORTS, storesOf } from './filters.js';
import { dealScore, siblings, verdictFor } from './verdict.js';

const ICONS = {
  Audio: 'M4 14v-4a8 8 0 0 1 16 0v4M4 14h3v6H4zM17 14h3v6h-3z',
  TVs: 'M3 5h18v12H3zM9 21h6',
  Laptops: 'M5 5h14v10H5zM3 19h18',
  'Smart Home': 'M4 11l8-7 8 7M6 10v9h12v-9',
  Kitchen: 'M7 3v8M4 3v4a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-2 6 0 8v10',
  Gaming: 'M6 8h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5.2 2L15 15H9l-1.8 2A3 3 0 0 1 2 15v-3a4 4 0 0 1 4-4zM7 11v4M5 13h4',
  Toys: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z',
  Home: 'M4 20V9l8-6 8 6v11M10 20v-6h4v6',
  Fashion: 'M9 4L4 7l2 4 2-1v10h8V10l2 1 2-4-5-3a3 3 0 0 1-6 0z',
  Fitness: 'M4 10v4M7 7v10M17 7v10M20 10v4M7 12h10',
  Phones: 'M8 3h8v18H8zM11 18h2',
  default: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
};

const icon = (category) =>
  `<svg class="cat-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[category] || ICONS.default}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function cardHtml(deal, all) {
  const v = verdictFor(deal, all);
  const off = percentOff(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="cat">${icon(deal.category)}${escapeHtml(deal.category)}</span>
    <span class="off-badge">−${off}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="card-store">at <strong>${escapeHtml(deal.store)}</strong></p>
  <p class="card-price"><span class="price">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="save">save ${usd(saving(deal))}</span></p>
  <p class="verdict verdict-${v.tier}"><span class="verdict-label">${v.label}</span><span class="verdict-why">${escapeHtml(v.evidence)}</span></p>
  <p class="card-meta">Score ${dealScore(deal, all)} · Checked ${checkedLabel(deal.checked)}</p>
  <p class="card-actions">
    <a class="btn-store" href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">View at ${escapeHtml(deal.store)} ↗</a>
    <a class="btn-detail" href="#/deal/${encodeURIComponent(deal.id)}">Details</a>
  </p>
</article>`;
}

export function filterBarHtml(deals, state, shownCount) {
  const cats = categoriesOf(deals);
  const stores = storesOf(deals);
  const opt = (value, label, current) =>
    `<option value="${escapeHtml(value)}"${value === current ? ' selected' : ''}>${escapeHtml(label)}</option>`;
  return `<section class="filters" aria-label="Search and filters">
  <label class="f-search">Search
    <input type="search" id="q" value="${escapeHtml(state.query)}" placeholder="Product, store, category…" autocomplete="off">
  </label>
  <label>Category
    <select id="f-category">${opt('all', 'All categories', state.category)}${cats.map((c) => opt(c, c, state.category)).join('')}</select>
  </label>
  <label>Store
    <select id="f-store">${opt('all', 'All stores', state.store)}${stores.map((s) => opt(s, s, state.store)).join('')}</select>
  </label>
  <label>Discount
    <select id="f-off">${[0, 20, 30, 40, 50].map((n) => opt(String(n), n === 0 ? 'Any discount' : `${n}%+ off`, String(state.minOff))).join('')}</select>
  </label>
  <label>Sort
    <select id="f-sort">${Object.entries(SORTS).map(([k, s]) => opt(k, s.label, state.sort)).join('')}</select>
  </label>
  <p class="f-count" role="status">Showing <strong>${shownCount}</strong> of ${deals.length} deals</p>
</section>`;
}

export function homeHtml(deals, state, shown) {
  const top = [...deals].sort((a, b) => dealScore(b, deals) - dealScore(a, deals)).slice(0, 3);
  const maxOff = Math.max(...deals.map(percentOff));
  const stores = storesOf(deals).length;
  const lastChecked = deals.map((d) => d.checked).sort().at(-1);
  return `<section class="hero">
  <h1>Black Friday 2026, checked deal by deal</h1>
  <p class="hero-sub">${deals.length} deals across ${stores} stores · biggest cut ${maxOff}% off · prices read ${checkedLabel(lastChecked)}</p>
  <div class="top-strip">
    <h2>Top 3 by deal score</h2>
    <ol>${top.map((d) => `<li><a href="#/deal/${encodeURIComponent(d.id)}">${escapeHtml(d.title)}</a> <span>${usd(d.price)} at ${escapeHtml(d.store)} · −${percentOff(d)}%</span></li>`).join('')}</ol>
  </div>
</section>
${filterBarHtml(deals, state, shown.length)}
<section class="grid" id="grid">${shown.length ? shown.map((d) => cardHtml(d, deals)).join('') : '<p class="empty">No deal matches those filters. <a href="#/">Clear them</a>.</p>'}</section>`;
}

export function detailHtml(deal, all) {
  const v = verdictFor(deal, all);
  const sibs = siblings(deal, all);
  const compare = sibs.length
    ? `<h2>Same product, other stores checked</h2>
<table class="compare">
  <thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th>Checked</th><th></th></tr></thead>
  <tbody>${[deal, ...sibs].sort((a, b) => a.price - b.price).map((d) => `<tr${d.id === deal.id ? ' class="here"' : ''}><td>${escapeHtml(d.store)}${d.id === deal.id ? ' (this one)' : ''}</td><td>${usd(d.price)}</td><td>${usd(d.was)}</td><td>−${percentOff(d)}%</td><td>${checkedLabel(d.checked)}</td><td><a href="${escapeHtml(d.url)}" rel="noopener" target="_blank">View ↗</a></td></tr>`).join('')}</tbody>
</table>`
    : '';
  return `<p class="back"><a href="#/">← All deals</a></p>
<article class="detail">
  <p class="cat">${icon(deal.category)}${escapeHtml(deal.category)} · at <strong>${escapeHtml(deal.store)}</strong></p>
  <h1>${escapeHtml(deal.title)}</h1>
  <p class="detail-price"><span class="price">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="off-badge">−${percentOff(deal)}%</span> <span class="save">you save ${usd(saving(deal))}</span></p>
  <p class="verdict verdict-${v.tier}"><span class="verdict-label">${v.label}</span><span class="verdict-why">${escapeHtml(v.evidence)}</span></p>
  <dl class="facts">
    <dt>Deal score</dt><dd>${dealScore(deal, all)} / 100</dd>
    <dt>Price checked</dt><dd>${checkedLabel(deal.checked)}</dd>
    <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
    <dt>Store link</dt><dd><a href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">${escapeHtml(deal.url)}</a></dd>
  </dl>
  <p><a class="btn-store big" href="${escapeHtml(deal.url)}" rel="noopener" target="_blank">Get it at ${escapeHtml(deal.store)} ↗</a></p>
  ${compare}
</article>`;
}

export function missingHtml() {
  return `<section class="detail"><h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p></section>`;
}

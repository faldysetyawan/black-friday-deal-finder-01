// Deal Radar: hash routing between the board (#/) and one deal (#/deal/<id>),
// with the filter state kept in the hash query so a filtered board can be linked
// and screenshotted exactly as shown. window.__shotReady tells a screenshot
// script when the page is on screen.

import { deals } from './data.js';
import { applyFilters } from './filters.js';
import { detailHtml, homeHtml, missingHtml } from './views.js';

const app = document.getElementById('app');

function stateFromHash() {
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  return {
    query: params.get('q') || '',
    category: params.get('category') || 'all',
    store: params.get('store') || 'all',
    minOff: Number(params.get('off') || 0),
    sort: params.get('sort') || 'score',
  };
}

function hashFor(state) {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.minOff) params.set('off', String(state.minOff));
  if (state.sort !== 'score') params.set('sort', state.sort);
  const qs = params.toString();
  return qs ? `#/?${qs}` : '#/';
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Radar`;
    app.innerHTML = found ? detailHtml(found, deals) : missingHtml();
  } else {
    document.title = 'Deal Radar — Black Friday 2026';
    const state = stateFromHash();
    app.innerHTML = homeHtml(deals, state, applyFilters(deals, state));
    const bind = (id, key, cast = (v) => v) => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => {
        const next = { ...stateFromHash(), [key]: cast(el.value) };
        history.replaceState(null, '', hashFor(next));
        render();
        const again = document.getElementById(id);
        again.focus();
        if (again.type === 'search') again.setSelectionRange(again.value.length, again.value.length);
      });
    };
    bind('q', 'query');
    bind('f-category', 'category');
    bind('f-store', 'store');
    bind('f-off', 'minOff', Number);
    bind('f-sort', 'sort');
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

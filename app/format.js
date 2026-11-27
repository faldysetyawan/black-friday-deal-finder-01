// Small formatting helpers shared by every view: money, percentages, dates, HTML escaping.

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: Number.isInteger(n) ? 0 : 2 });

export const percentOff = (deal) => Math.round((1 - deal.price / deal.was) * 100);

export const saving = (deal) => deal.was - deal.price;

export const checkedLabel = (iso) =>
  new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC',
  }) + ' UTC';

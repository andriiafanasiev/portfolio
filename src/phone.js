// An iPhone: bezel, Dynamic Island, status bar in the site's own colour, then whatever is on the screen.
const icons =
  '<svg viewBox="0 0 66 12" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8"/><path d="M29 3.2a10 10 0 0 1 13 0l-1.4 1.5a8 8 0 0 0-10.2 0zm2.6 2.8a6 6 0 0 1 7.8 0L38 7.5a4 4 0 0 0-5 0zm2.6 2.8a2.2 2.2 0 0 1 2.6 0l-1.3 1.5z"/><rect x="47" y="1.5" width="16" height="9" rx="2.6" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="48.6" y="3.1" width="12.8" height="5.8" rx="1.4"/><rect x="63.8" y="4.3" width="1.6" height="3.4" rx=".8" opacity=".45"/></g></svg>';

export const phoneBody = (screen, { bar, tone = 'dark' }) =>
  `<div class="phone-body"><div class="phone-screen" style="--bar:${bar}" data-tone="${tone}"><div class="phone-status" aria-hidden="true"><span>9:41</span>${icons}</div><span class="phone-island" aria-hidden="true"></span>${screen}</div></div>`;

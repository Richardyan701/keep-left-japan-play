// Always the newest version. The page asks for the number of the newest one at every start, and again whenever somebody comes back to it.
// Before a drive has begun the new one is loaded at once. During a drive nobody is thrown out: the game says so and offers it in the menu ('newer' in main.js).
(() => {
  const mine = document.currentScript.dataset.v, page = location.pathname, came = new URLSearchParams(location.search).get('v'); let last = 0, said = false;
  if (location.search) history.replaceState(null, '', page + location.hash);
  /* loaded under a number: put the new page in the place of the old one that the browser still keeps, for the next start */ if (came) fetch(page, { cache: 'reload' }).catch(() => {});
  const newest = async () => { last = Date.now(); try { const r = await fetch('version.json?' + last, { cache: 'no-store' }), v = r.ok ? (await r.json()).v : mine; return /^[0-9a-f]{6,16}$/.test(v) ? v : mine; } catch { return mine; /* no connection: what is here will do */ } };
  const look = async () => {
    const v = await newest(); if (v === mine || v === came) return; /* came: asked for it and still got the old one, so no going round in circles */
    if (!(window.__g && window.__g())) location.replace(page + '?v=' + v + location.hash); else if (!said) { said = true; window.dispatchEvent(new CustomEvent('newer', { detail: v })); }
  };
  look(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 60000) look(); }); window.addEventListener('pageshow', (e) => { if (e.persisted) look(); });
})();

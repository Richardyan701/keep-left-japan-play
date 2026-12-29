// The game is shown on its own page only. Nobody can put it inside a page of theirs, with advertising around it: there it does not start and points to the real one.
// <plaintext> turns the rest of the page, the game included, into text that is not shown.
if (window.top !== window.self) document.write('<body style="margin:0;background:#0e1424"><a href="./" target="_blank" rel="noopener" style="position:fixed;inset:0;display:grid;place-items:center;font:600 20px system-ui;color:#fff">Play Keep Left Japan on its own page</a><plaintext hidden>');

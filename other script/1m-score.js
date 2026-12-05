(() => {
  const input = prompt("Score:");
  if (!input) return;
  
  const target = parseInt(input, 10);
  if (isNaN(target)) return;

  let app = null;

  const find = (o, d = 0) => {
    if (!o || typeof o !== 'object' || d > 6 || app) return;
    if (o.highscore && typeof o.highscore.score === 'function') {
      app = o;
      return;
    }
    for (let k in o) {
      if (o.hasOwnProperty(k) && !['window', 'parent', 'stage', 'children'].includes(k)) {
        try { find(o[k], d + 1); } catch (e) {}
      }
    }
  };

  find(window.app);

  if (app) {
    const orig = app.highscore.score;
    app.highscore.score = function(s, data) {
      console.log("orig:", s, "fake:", target);
      return orig.call(this, target, data);
    };
    console.log("ready");
  } else {
    console.log("not found, start game first");
  }
})();

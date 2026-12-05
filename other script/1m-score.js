// fixed - Shadow bans you from leaderboards
(() => {
  const input = prompt("Score:");
  if (!input) return;
  
  const target = parseInt(input, 10);
  if (isNaN(target)) return;

  let start = Date.now();

  const origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function(body) {
    if (typeof body === 'string' && body.includes('latestUserScore')) {
      try {
        const data = JSON.parse(body);
        if (data.params && data.params.latestUserScore !== undefined) {
          const score = data.params.latestUserScore;
          const time = (Date.now() - start) / 1000;
          const mult = target / score;
          
          data.params.latestUserScore = target;
          data.params.playedTime = time * mult;
          
          if (data.params.firstBlockLength) data.params.firstBlockLength *= mult;
          if (data.params.userBlockLength) data.params.userBlockLength *= mult;
          if (data.params.lastBlockLength) data.params.lastBlockLength *= mult;

          body = JSON.stringify(data);
          console.log("real:", score, "fake:", target);
          console.log("time:", time.toFixed(1), "->", (time * mult).toFixed(1));
        }
      } catch (e) {}
    }
    return origSend.call(this, body);
  };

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
    console.log("ready");
  } else {
    console.log("not found, start game first");
  }
})();

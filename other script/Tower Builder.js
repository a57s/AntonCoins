// Open https://anton.app/en_us/games > Tower Builder > Start > execute script
(() => {
  if (!window.PIXI) return;
  if (window.__stopAutoDrop) window.__stopAutoDrop();

  if (!window.__addChildHooked) {
    const origAdd = PIXI.Container.prototype.addChild;
    const origAddAt = PIXI.Container.prototype.addChildAt;

    PIXI.Container.prototype.addChild = function(...children) {
      for (const c of children) {
        if (c && c.blockHeight === 30 && c.blockDimension) window.__blockContainer = this;
      }
      return origAdd.apply(this, children);
    };
    
    PIXI.Container.prototype.addChildAt = function(child, idx) {
      if (child && child.blockHeight === 30 && child.blockDimension) window.__blockContainer = this;
      return origAddAt.call(this, child, idx);
    };
    window.__addChildHooked = true;
  }

  function pressSpace() {
    document.dispatchEvent(new KeyboardEvent("keydown", {key:" ", code:"Space", keyCode:32, which:32, bubbles:true}));
    document.dispatchEvent(new KeyboardEvent("keyup", {key:" ", code:"Space", keyCode:32, which:32, bubbles:true}));
  }

  function findContainerIn(node) {
    if (!node || !node.children) return null;
    if (node.children.some(c => c && c.blockHeight === 30 && c.blockDimension)) return node;
    for (const child of node.children) {
      const f = findContainerIn(child);
      if (f) return f;
    }
    return null;
  }

  function getContainer() {
    if (window.__blockContainer && window.__blockContainer.children.some(c => c && c.blockHeight === 30)) return window.__blockContainer;
    const page = window.app?.currentPage;
    if (page) {
      for (const k of Object.keys(page)) {
        const v = page[k];
        if (v && v.stage) {
          const found = findContainerIn(v.stage);
          if (found) {
            window.__blockContainer = found;
            return found;
          }
        }
      }
    }
    return null;
  }

  const positions = new WeakMap();
  let running = true;
  let lastDropTime = 0;

  window.__stopAutoDrop = () => { running = false; };

  function tick() {
    if (!running) return;
    const now = performance.now();
    const container = getContainer();
    
    if (!container) {
      requestAnimationFrame(tick);
      return;
    }

    const blocks = container.children.filter(c => c && c.blockHeight === 30 && c.blockDimension && c.alive);
    let movingBlock = null;
    let maxDelta = 0;

    for (const b of blocks) {
      const prev = positions.get(b);
      if (prev) {
        const d = Math.abs(b.x - prev.x) + Math.abs(b.y - prev.y);
        if (d > 0.1 && d > maxDelta) {
          maxDelta = d;
          movingBlock = b;
        }
      }
      positions.set(b, { x: b.x, y: b.y });
    }

    if (movingBlock) {
      const placed = blocks.filter(b => b !== movingBlock && b.dy === 0);
      placed.sort((a, b) => a.y - b.y);
      const lastBlock = placed[0];

      const targetX = lastBlock ? lastBlock.mx : 0;
      const targetZ = lastBlock ? lastBlock.mz : 0;

      let diff = Infinity;
      if (movingBlock.dx !== 0) diff = Math.abs(movingBlock.mx - targetX);
      else if (movingBlock.dz !== 0) diff = Math.abs(movingBlock.mz - targetZ);

      if (diff < 9 && now - lastDropTime > 10) {
        lastDropTime = now;
        pressSpace();
      }
    }
    requestAnimationFrame(tick);
  }
  
  tick();
})();

(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});

  function createViewport(opts) {
    var stageEl = opts.stageEl;
    var worldEl = opts.worldEl;
    var minimapEl = opts.minimapEl;
    var zoomReadoutEl = opts.zoomReadoutEl;
    var worldWidth = opts.worldWidth;
    var worldHeight = opts.worldHeight;
    var onCardTap = opts.onCardTap;
    var onStageTap = opts.onStageTap;

    var MIN_SCALE = 0.06;
    var MAX_SCALE = 2.60;

    var state = {
      x: 0,
      y: 0,
      scale: 0.55
    };

    var animFrame = null;
    var inertiaFrame = null;
    var currentLod = '';

    var pointerDrag = {
      active: false,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
      vx: 0,
      vy: 0,
      moved: false,
      targetNodeId: null
    };

    var touchState = {
      mode: 'none', // 'pan' | 'pinch'
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
      vx: 0,
      vy: 0,
      moved: false,
      targetNodeId: null,
      pinchStartDist: 0,
      pinchStartScale: 1,
      pinchWorldX: 0,
      pinchWorldY: 0
    };

    var minimapDrag = false;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function clampPosition(nx, ny, s) {
      var vw = stageEl.clientWidth || global.innerWidth;
      var vh = stageEl.clientHeight || global.innerHeight;
      var margin = Math.min(180, vw * 0.25, vh * 0.25);
      var minX = margin - worldWidth * s;
      var maxX = vw - margin;
      var minY = margin - worldHeight * s;
      var maxY = vh - margin;
      return {
        x: clamp(nx, minX, maxX),
        y: clamp(ny, minY, maxY)
      };
    }

    function applyTransform() {
      var clamped = clampPosition(state.x, state.y, state.scale);
      state.x = clamped.x;
      state.y = clamped.y;

      worldEl.style.transform =
        'translate3d(' + state.x.toFixed(2) + 'px,' + state.y.toFixed(2) + 'px,0) scale(' + state.scale.toFixed(5) + ')';

      /* Semantic zoom level class */
      var lod = state.scale < 0.34 ? 'zoom-far' : (state.scale < 0.84 ? 'zoom-mid' : 'zoom-near');
      if (lod !== currentLod) {
        stageEl.classList.remove('zoom-far', 'zoom-mid', 'zoom-near');
        stageEl.classList.add(lod);
        currentLod = lod;
      }

      if (zoomReadoutEl) {
        zoomReadoutEl.textContent = Math.round(state.scale * 100) + '%';
      }

      syncMinimap();
    }

    function syncMinimap() {
      if (!minimapEl) return;
      var rect = minimapEl.querySelector('#minimap-viewport-rect');
      if (!rect) return;
      var vw = stageEl.clientWidth || global.innerWidth;
      var vh = stageEl.clientHeight || global.innerHeight;
      var wx = -state.x / state.scale;
      var wy = -state.y / state.scale;
      var ww = vw / state.scale;
      var wh = vh / state.scale;

      var cx = clamp(wx, 0, worldWidth);
      var cy = clamp(wy, 0, worldHeight);
      var cw = clamp(ww, 80, worldWidth);
      var ch = clamp(wh, 80, worldHeight);

      rect.setAttribute('x', cx.toFixed(1));
      rect.setAttribute('y', cy.toFixed(1));
      rect.setAttribute('width', cw.toFixed(1));
      rect.setAttribute('height', ch.toFixed(1));
    }

    function cancelAnimations() {
      if (animFrame) {
        cancelAnimationFrame(animFrame);
        animFrame = null;
      }
      if (inertiaFrame) {
        cancelAnimationFrame(inertiaFrame);
        inertiaFrame = null;
      }
    }

    function zoomAtPoint(clientX, clientY, newScale) {
      var rect = stageEl.getBoundingClientRect();
      var sx = clientX - rect.left;
      var sy = clientY - rect.top;
      var clampedScale = clamp(newScale, MIN_SCALE, MAX_SCALE);
      var worldX = (sx - state.x) / state.scale;
      var worldY = (sy - state.y) / state.scale;

      state.scale = clampedScale;
      state.x = sx - worldX * clampedScale;
      state.y = sy - worldY * clampedScale;
      applyTransform();
    }

    function flyTo(worldX, worldY, targetScale, durationMs) {
      cancelAnimations();
      var vw = stageEl.clientWidth || global.innerWidth;
      var vh = stageEl.clientHeight || global.innerHeight;
      var endScale = clamp(targetScale || state.scale, MIN_SCALE, MAX_SCALE);
      var endX = vw * 0.5 - worldX * endScale;
      var endY = vh * 0.5 - worldY * endScale;
      var clampedEnd = clampPosition(endX, endY, endScale);

      var startX = state.x;
      var startY = state.y;
      var startScale = state.scale;
      var dur = durationMs === undefined ? 680 : durationMs;

      if (dur <= 0) {
        state.x = clampedEnd.x;
        state.y = clampedEnd.y;
        state.scale = endScale;
        applyTransform();
        return;
      }

      var startTime = performance.now();
      function step(now) {
        var t = Math.min(1, (now - startTime) / dur);
        /* Cubic ease-in-out */
        var ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        state.scale = startScale + (endScale - startScale) * ease;
        state.x = startX + (clampedEnd.x - startX) * ease;
        state.y = startY + (clampedEnd.y - startY) * ease;
        applyTransform();

        if (t < 1) {
          animFrame = requestAnimationFrame(step);
        } else {
          animFrame = null;
        }
      }
      animFrame = requestAnimationFrame(step);
    }

    function fitBounds(bounds, paddingPx, durationMs) {
      var pad = paddingPx === undefined ? 56 : paddingPx;
      var vw = Math.max(240, (stageEl.clientWidth || global.innerWidth) - pad * 2);
      var vh = Math.max(240, (stageEl.clientHeight || global.innerHeight) - pad * 2);
      var bw = Math.max(100, bounds.maxX - bounds.minX);
      var bh = Math.max(100, bounds.maxY - bounds.minY);
      var targetScale = clamp(Math.min(vw / bw, vh / bh), MIN_SCALE, MAX_SCALE);
      var cx = (bounds.minX + bounds.maxX) * 0.5;
      var cy = (bounds.minY + bounds.maxY) * 0.5;
      flyTo(cx, cy, targetScale, durationMs === undefined ? 680 : durationMs);
    }

    function fitWorld(durationMs) {
      /* Leave bottom space clear for the Chronicle bar so bottom tiers are unobstructed */
      fitBounds({ minX: 40, maxX: worldWidth - 40, minY: -220, maxY: worldHeight + 520 }, 24, durationMs);
    }

    function startInertia(vx, vy) {
      cancelAnimations();
      var speed = Math.hypot(vx, vy);
      if (speed < 0.14) return;
      var curVx = vx;
      var curVy = vy;
      var lastT = performance.now();

      function tick(now) {
        var dt = Math.min(34, now - lastT);
        lastT = now;
        var friction = Math.pow(0.92, dt / 16.67);
        curVx *= friction;
        curVy *= friction;
        state.x += curVx * dt;
        state.y += curVy * dt;
        applyTransform();

        if (Math.hypot(curVx, curVy) > 0.04) {
          inertiaFrame = requestAnimationFrame(tick);
        } else {
          inertiaFrame = null;
        }
      }
      inertiaFrame = requestAnimationFrame(tick);
    }

    function findNodeId(target) {
      if (!target || !target.closest) return null;
      var nodeGroup = target.closest('.node-group');
      return nodeGroup ? nodeGroup.getAttribute('data-id') : null;
    }

    /* ---------------- Mouse Pan, Wheel Zoom, Double-Click ---------------- */

    stageEl.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      cancelAnimations();
      pointerDrag.active = true;
      pointerDrag.startX = e.clientX;
      pointerDrag.startY = e.clientY;
      pointerDrag.lastX = e.clientX;
      pointerDrag.lastY = e.clientY;
      pointerDrag.lastTime = performance.now();
      pointerDrag.vx = 0;
      pointerDrag.vy = 0;
      pointerDrag.moved = false;
      pointerDrag.targetNodeId = findNodeId(e.target);
      stageEl.classList.add('is-dragging');
    });

    global.addEventListener('mousemove', function (e) {
      if (!pointerDrag.active) return;
      var dx = e.clientX - pointerDrag.lastX;
      var dy = e.clientY - pointerDrag.lastY;
      var now = performance.now();
      var dt = Math.max(1, now - pointerDrag.lastTime);

      if (!pointerDrag.moved && Math.hypot(e.clientX - pointerDrag.startX, e.clientY - pointerDrag.startY) > 5) {
        pointerDrag.moved = true;
      }

      state.x += dx;
      state.y += dy;
      pointerDrag.vx = 0.7 * (dx / dt) + 0.3 * pointerDrag.vx;
      pointerDrag.vy = 0.7 * (dy / dt) + 0.3 * pointerDrag.vy;
      pointerDrag.lastX = e.clientX;
      pointerDrag.lastY = e.clientY;
      pointerDrag.lastTime = now;
      applyTransform();
    });

    global.addEventListener('mouseup', function (e) {
      if (!pointerDrag.active) return;
      pointerDrag.active = false;
      stageEl.classList.remove('is-dragging');

      if (!pointerDrag.moved) {
        var clickedId = findNodeId(e.target) || pointerDrag.targetNodeId;
        if (clickedId && onCardTap) {
          onCardTap(clickedId);
        } else if (!clickedId && onStageTap) {
          onStageTap();
        }
      } else {
        var age = performance.now() - pointerDrag.lastTime;
        if (age < 75) {
          startInertia(pointerDrag.vx, pointerDrag.vy);
        }
      }
    });

    stageEl.addEventListener('wheel', function (e) {
      e.preventDefault();
      cancelAnimations();
      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= 240;

      var intensity = e.ctrlKey ? 0.0085 : 0.0018;
      var factor = Math.exp(-delta * intensity);
      zoomAtPoint(e.clientX, e.clientY, state.scale * factor);
    }, { passive: false });

    stageEl.addEventListener('dblclick', function (e) {
      if (findNodeId(e.target)) return;
      e.preventDefault();
      cancelAnimations();
      var rect = stageEl.getBoundingClientRect();
      var sx = e.clientX - rect.left;
      var sy = e.clientY - rect.top;
      var wx = (sx - state.x) / state.scale;
      var wy = (sy - state.y) / state.scale;
      var targetScale = e.shiftKey ? state.scale * 0.6 : state.scale * 1.65;
      flyTo(wx, wy, targetScale, 380);
    });

    /* ---------------- Touch Pan & Two-Finger Pinch ---------------- */

    stageEl.addEventListener('touchstart', function (e) {
      cancelAnimations();
      if (e.touches.length === 1) {
        var t = e.touches[0];
        touchState.mode = 'pan';
        touchState.startX = t.clientX;
        touchState.startY = t.clientY;
        touchState.lastX = t.clientX;
        touchState.lastY = t.clientY;
        touchState.lastTime = performance.now();
        touchState.vx = 0;
        touchState.vy = 0;
        touchState.moved = false;
        touchState.targetNodeId = findNodeId(e.target);
      } else if (e.touches.length === 2) {
        touchState.mode = 'pinch';
        touchState.moved = true;
        var t1 = e.touches[0], t2 = e.touches[1];
        touchState.pinchStartDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
        touchState.pinchStartScale = state.scale;
        var rect = stageEl.getBoundingClientRect();
        var midX = (t1.clientX + t2.clientX) * 0.5 - rect.left;
        var midY = (t1.clientY + t2.clientY) * 0.5 - rect.top;
        touchState.pinchWorldX = (midX - state.x) / state.scale;
        touchState.pinchWorldY = (midY - state.y) / state.scale;
      }
    }, { passive: true });

    stageEl.addEventListener('touchmove', function (e) {
      if (touchState.mode === 'pan' && e.touches.length === 1) {
        e.preventDefault();
        var t = e.touches[0];
        var dx = t.clientX - touchState.lastX;
        var dy = t.clientY - touchState.lastY;
        var now = performance.now();
        var dt = Math.max(1, now - touchState.lastTime);
        if (!touchState.moved && Math.hypot(t.clientX - touchState.startX, t.clientY - touchState.startY) > 6) {
          touchState.moved = true;
        }
        state.x += dx;
        state.y += dy;
        touchState.vx = 0.7 * (dx / dt) + 0.3 * touchState.vx;
        touchState.vy = 0.7 * (dy / dt) + 0.3 * touchState.vy;
        touchState.lastX = t.clientX;
        touchState.lastY = t.clientY;
        touchState.lastTime = now;
        applyTransform();
      } else if (touchState.mode === 'pinch' && e.touches.length === 2) {
        e.preventDefault();
        var t1 = e.touches[0], t2 = e.touches[1];
        var dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
        var newScale = clamp(touchState.pinchStartScale * (dist / touchState.pinchStartDist), MIN_SCALE, MAX_SCALE);
        var rect = stageEl.getBoundingClientRect();
        var midX = (t1.clientX + t2.clientX) * 0.5 - rect.left;
        var midY = (t1.clientY + t2.clientY) * 0.5 - rect.top;
        state.scale = newScale;
        state.x = midX - touchState.pinchWorldX * newScale;
        state.y = midY - touchState.pinchWorldY * newScale;
        applyTransform();
      }
    }, { passive: false });

    stageEl.addEventListener('touchend', function (e) {
      if (touchState.mode === 'pan' && e.touches.length === 0) {
        if (!touchState.moved) {
          if (touchState.targetNodeId && onCardTap) {
            onCardTap(touchState.targetNodeId);
          } else if (!touchState.targetNodeId && onStageTap) {
            onStageTap();
          }
        } else if (performance.now() - touchState.lastTime < 85) {
          startInertia(touchState.vx, touchState.vy);
        }
        touchState.mode = 'none';
      } else if (e.touches.length < 2 && touchState.mode === 'pinch') {
        touchState.mode = 'none';
      }
    });

    /* ---------------- Interactive Minimap Navigation ---------------- */

    function jumpFromMinimapEvent(e) {
      if (!minimapEl) return;
      var rect = minimapEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var wx = clamp(((e.clientX - rect.left) / rect.width) * worldWidth, 0, worldWidth);
      var wy = clamp(((e.clientY - rect.top) / rect.height) * worldHeight, 0, worldHeight);
      var vw = stageEl.clientWidth || global.innerWidth;
      var vh = stageEl.clientHeight || global.innerHeight;
      cancelAnimations();
      state.x = vw * 0.5 - wx * state.scale;
      state.y = vh * 0.5 - wy * state.scale;
      applyTransform();
    }

    if (minimapEl) {
      minimapEl.addEventListener('mousedown', function (e) {
        if (e.button !== 0) return;
        e.stopPropagation();
        minimapDrag = true;
        jumpFromMinimapEvent(e);
      });
      global.addEventListener('mousemove', function (e) {
        if (!minimapDrag) return;
        jumpFromMinimapEvent(e);
      });
      global.addEventListener('mouseup', function () {
        minimapDrag = false;
      });
    }

    /* ---------------- Keyboard Navigation & Resize ---------------- */

    global.addEventListener('resize', function () {
      applyTransform();
    });

    return {
      getState: function () {
        return { x: state.x, y: state.y, scale: state.scale };
      },
      panBy: function (dx, dy) {
        cancelAnimations();
        state.x += dx;
        state.y += dy;
        applyTransform();
      },
      zoomBy: function (factor) {
        var rect = stageEl.getBoundingClientRect();
        var cx = rect.left + rect.width * 0.5;
        var cy = rect.top + rect.height * 0.5;
        var wx = (rect.width * 0.5 - state.x) / state.scale;
        var wy = (rect.height * 0.5 - state.y) / state.scale;
        var target = clamp(state.scale * factor, MIN_SCALE, MAX_SCALE);
        if (cx || cy) {
          flyTo(wx, wy, target, 240);
        }
      },
      flyTo: flyTo,
      fitBounds: fitBounds,
      fitWorld: fitWorld,
      applyTransform: applyTransform
    };
  }

  NS.Viewport = {
    createViewport: createViewport
  };
})(window);

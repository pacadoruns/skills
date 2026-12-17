/* global window */
/*
 * The figure in motion, for the Wrapped page. Paste this file whole into one <script> at the end of
 * the page and change nothing in it. Then:
 *
 *   const motion = figureMotion();
 *   motion.show(cards[0]);   // the cover: he runs in from the left and runs on in his place
 *   motion.show(cards[i]);   // each time a card opens, after it is shown: he hops there
 *   motion.stop();           // before you make images of the cards: the stills are back
 *
 * On a card he goes to its largest figure marked data-figure (the large pose, or else the logo in
 * the corner), takes his colours from its --shape and --ground, and moves in its pose there. The
 * still he stands on is hidden while he moves. With reduced motion this does nothing, and without
 * it every card is complete. He is drawing: no number is read from him.
 */
(function () {
  'use strict';
  const BOX = { x: -190, y: -270, w: 400, h: 400 };
  const LOGO = { lean: 15, bend: 20, len: 138, base: 100, tip: 50 };
  const STONE = { r: 38, x: 4, y: 4 };
  /** The room a pose takes over the ground, in figure units. */
  const HEIGHT = 288;
  const IDLE_MS = 30000;
  const MARK_MS = 1100;
  const STEPS = 1.55;
  const SPEED = 300;

  const rad = Math.PI / 180;
  const r1 = (v) => Math.round(v * 10) / 10;
  const mix = (a, b, t) => a + (b - a) * t;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => {
    const v = clamp(t);
    return v * v * (3 - 2 * v);
  };

  /* ---- the shape: a circle that travels up a curved spine while it shrinks */
  function figurePath(s) {
    const n = 26;
    const left = [];
    const right = [];
    let x = 0;
    let y = 0;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const a = (s.lean + s.bend * t) * rad;
      const tx = Math.sin(a);
      const ty = -Math.cos(a);
      if (i > 0) {
        x += (tx * s.len) / n;
        y += (ty * s.len) / n;
      }
      const r = s.base + (s.tip - s.base) * (1.75 * t * t - 0.75 * t * t * t);
      const d = ((s.tip - s.base) * (3.5 * t - 2.25 * t * t)) / s.len;
      const k = Math.sqrt(Math.max(0, 1 - d * d));
      right.push(r1(x + r * (-ty * k - tx * d)) + ',' + r1(y + r * (tx * k - ty * d)));
      left.unshift(r1(x + r * (ty * k - tx * d)) + ',' + r1(y + r * (-tx * k - ty * d)));
    }
    return 'M' + right.join('L') + 'A' + r1(s.tip) + ',' + r1(s.tip) + ' 0 0 0 ' + left[0] + 'L' + left.join('L') + 'A' + r1(s.base) + ',' + r1(s.base) + ' 0 0 0 ' + right[0] + 'Z';
  }

  /* ---- the poses */
  const GAIT = {
    steady: { steps: 1.55, height: 46, speed: 210, lean: 9, bend: 17, soft: 0.8 },
    firm: { steps: 2.15, height: 34, speed: 470, lean: 19, bend: 23, soft: 0.9 },
    long: { steps: 1.7, height: 34, speed: 200, lean: 10, bend: 18, soft: 0.7 },
    surge: { steps: 2.9, height: 40, speed: 900, lean: 30, bend: 26, soft: 1.25 },
    jog: { steps: 1.5, height: 20, speed: 120, lean: 2, bend: 12, soft: 0.6 },
  };
  const SURGE = { every: 4.6, up: 0.5, from: 2.5, down: 0.7 };
  const surgeAt = (t) => {
    const u = t % SURGE.every;
    return ease(u / SURGE.up) - ease((u - SURGE.from) / SURGE.down);
  };

  function bounce(g, p, side) {
    const near = Math.min(p, 1 - p) / 0.13;
    const ground = Math.exp(-near * near);
    const squash = g.soft * ground;
    const air = g.soft * (1 - ground);
    const turn = 2 * Math.PI * p;
    return {
      y: -Math.abs(g.height * 4 * p * (1 - p)),
      spine: {
        lean: g.lean + 4 * Math.sin(turn),
        bend: g.bend + side * 3 * Math.sin(Math.PI * p),
        len: LOGO.len * (1 - 0.26 * squash + 0.1 * air),
        base: LOGO.base * (1 + 0.07 * squash - 0.025 * air),
        tip: LOGO.tip * (1 + 0.05 * squash),
      },
      stone: { x: 4 - 3 * Math.sin(turn), y: 4 + 11 * Math.cos(turn - 0.5) },
    };
  }
  const sideOf = (landings) => (Math.floor(landings) % 2 ? 1 : -1);

  function surgeLandings(t) {
    const per = 1 / 60;
    const whole = Math.floor(t / SURGE.every);
    const sum = (until) => {
      let n = 0;
      for (let u = 0; u < until; u += per) n += mix(GAIT.jog.steps, GAIT.surge.steps, surgeAt(u)) * Math.min(per, until - u);
      return n;
    };
    return whole * sum(SURGE.every) + sum(t - whole * SURGE.every);
  }

  const settled = (spine, stone) => ({ spine, stone, y: 0, landed: 0, speed: 0 });

  /** The pose of a look after t seconds: steady, firm, long, fast, strength, ride, swim, rest, race or other. */
  function pose(look, t) {
    const breath = (per) => 0.5 - 0.5 * Math.cos(t * per);
    switch (look) {
      case 'steady':
      case 'firm':
      case 'long': {
        const g = GAIT[look];
        const n = t * g.steps;
        return Object.assign(bounce(g, n % 1, sideOf(n)), { landed: Math.floor(n), speed: g.speed });
      }
      case 'fast': {
        const q = surgeAt(t);
        const of = (k) => mix(GAIT.jog[k], GAIT.surge[k], q);
        const n = surgeLandings(t);
        return Object.assign(bounce({ steps: of('steps'), height: of('height'), speed: of('speed'), lean: of('lean'), bend: of('bend'), soft: of('soft') }, n % 1, sideOf(n)), { landed: Math.floor(n), speed: of('speed') });
      }
      case 'strength': {
        const u = (t % 3.2) / 3.2;
        const q = ease(u / 0.36) - ease((u - 0.5) / 0.2);
        return settled({ lean: 0, bend: 0, len: LOGO.len * (1 - 0.5 * q), base: LOGO.base * (1 + 0.16 * q), tip: LOGO.tip * (1 + 0.36 * q) }, { x: 0, y: 4 + 12 * q });
      }
      case 'ride': {
        const q = breath(5);
        return Object.assign(settled({ lean: 48, bend: 22, len: LOGO.len * (1 + 0.03 * q), base: LOGO.base, tip: LOGO.tip }, { x: 6 * Math.cos(t * 5), y: 6 * Math.sin(t * 5) }), { speed: 620 });
      }
      case 'swim': {
        const q = Math.sin(t * 2.2);
        return Object.assign(settled({ lean: 80 + 4 * q, bend: 8 - 8 * q, len: LOGO.len * 1.14, base: LOGO.base * 0.92, tip: LOGO.tip }, { x: 4, y: 4 * q }), { speed: 150 });
      }
      case 'rest': {
        const q = breath(1.35);
        return settled({ lean: -84, bend: -19, len: LOGO.len * (1 - 0.02 * q), base: LOGO.base * (1 + 0.045 * q), tip: LOGO.tip }, { x: 0, y: 2 - 4 * q });
      }
      case 'race': {
        const q = breath(1.7);
        return settled({ lean: 0, bend: 0, len: LOGO.len * (1 + 0.025 * q), base: LOGO.base * (1 + 0.015 * q), tip: LOGO.tip }, { x: 0, y: 4 - 3 * q });
      }
      default: {
        const q = breath(1.7);
        return settled(Object.assign({}, LOGO, { len: LOGO.len * (1 + 0.025 * q) }), { x: STONE.x, y: STONE.y - 2 * q });
      }
    }
  }

  /** From one place to another in hops bounces of height; q runs 0 to 1. */
  function hop(from, to, o, q) {
    const at = clamp(q);
    const n = at * o.hops;
    const landed = Math.min(o.hops, Math.floor(n));
    const place = { x: mix(from.x, to.x, at), y: mix(from.y, to.y, at), scale: mix(from.scale, to.scale, at) };
    const dir = to.x < from.x ? -1 : 1;
    const b = bounce({ steps: 1, height: o.height / place.scale, speed: 0, lean: dir * 12, bend: dir * 17, soft: 0.95 }, n - landed, sideOf(n));
    return { place, pose: Object.assign(b, { landed, speed: 0 }) };
  }

  /* ---- the movement */
  const isHex = (c) => c.length === 7 && /^#[0-9a-f]+$/i.test(c);
  const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const blend = (a, b, t) =>
    isHex(a) && isHex(b) ? '#' + channels(a).map((v, i) => Math.round(mix(v, channels(b)[i], t)).toString(16).padStart(2, '0')).join('') : t < 0.5 ? a : b;
  const between = (a, b, t) => ({
    y: mix(a.y, b.y, t),
    landed: b.landed,
    speed: b.speed,
    stone: { x: mix(a.stone.x, b.stone.x, t), y: mix(a.stone.y, b.stone.y, t) },
    spine: {
      lean: mix(a.spine.lean, b.spine.lean, t),
      bend: mix(a.spine.bend, b.spine.bend, t),
      len: mix(a.spine.len, b.spine.len, t),
      base: mix(a.spine.base, b.spine.base, t),
      tip: mix(a.spine.tip, b.spine.tip, t),
    },
  });
  /** The dots behind a runner in his place, in figure units, up to far behind him. */
  function stream(t, far) {
    let out = '';
    for (let i = 0; i < 40; i++) {
      const age = (((t * STEPS) % 1) + i) / STEPS;
      if (age * SPEED > far || age > t) break;
      out += '<circle cx="' + r1(-age * SPEED) + '" cy="109" r="' + r1(10 * clamp(age * 3 + 0.2)) + '"/>';
    }
    return out;
  }

  function figureMotion() {
    const w = window;
    const doc = w.document;
    const none = { show() {}, stop() {} };
    if (!w.requestAnimationFrame || (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches)) return none;

    const layer = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    layer.setAttribute('aria-hidden', 'true');
    layer.setAttribute('focusable', 'false');
    layer.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:30';
    layer.innerHTML = '<g></g><g><path></path><circle r="' + STONE.r + '"></circle></g>';
    doc.body.appendChild(layer);
    const dots = layer.children[0];
    const man = layer.children[1];
    const body = man.children[0];
    const stoneEl = man.children[1];

    /** A figure's place on the screen: the middle of its base, its ground line, and its scale. Null while it is not shown. */
    const placeOf = (el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      const s = Math.min(r.width / BOX.w, r.height / BOX.h);
      return { x: r.left + (r.width - BOX.w * s) / 2 - BOX.x * s, y: r.top + (r.height - BOX.h * s) / 2 + (100 - BOX.y) * s, scale: s };
    };
    const spotOf = (card) => {
      const all = Array.from(card.querySelectorAll('[data-figure]'));
      let best = null;
      let high = 0;
      for (const el of all) {
        const r = el.getBoundingClientRect();
        if (r.height > high) {
          best = el;
          high = r.height;
        }
      }
      return best || all.find((el) => el.getAttribute('data-figure') !== 'other') || all[0] || null;
    };
    const colours = (el) => {
      const cs = w.getComputedStyle(el);
      return { shape: cs.getPropertyValue('--shape').trim() || '#163B22', stone: cs.getPropertyValue('--ground').trim() || '#FFFFFF' };
    };

    const him = { x: -200, y: 0, scale: 0.3, pose: pose('other', 0), shape: '#163B22', stone: '#FFFFFF', on: null, card: null, look: 'other', since: 0, from: null };
    let flight = null;
    let marks = [];
    let hidden = [];
    let clock = 0;
    let frame = 0;
    let last = 0;
    let touched = w.performance.now();
    let shown = false;

    function show(card) {
      const to = card && spotOf(card);
      if (!to) return;
      if (hidden.indexOf(to) < 0) {
        hidden.push(to);
        to.style.visibility = 'hidden';
      }
      const goal = placeOf(to) || { x: w.innerWidth / 2, y: w.innerHeight * 0.8, scale: 0.4 };
      const c = colours(to);
      const first = !shown;
      shown = true;
      if (first) Object.assign(him, { x: -goal.scale * 220 - 40, y: goal.y, scale: goal.scale, shape: c.shape, stone: c.stone });
      const from = { x: him.x, y: him.y, scale: him.scale };
      const far = Math.hypot(goal.x - from.x, goal.y - from.y);
      const hops = Math.max(1, Math.min(4, Math.round(far / (230 + goal.scale * HEIGHT * 0.5))));
      flight = {
        to,
        card,
        look: to.getAttribute('data-figure') || 'other',
        from,
        goal,
        hops,
        ms: first ? 1300 : hops * 310,
        // As on the home page, but never so high that he leaves the top of the screen.
        height: Math.max(24, Math.min(Math.max(70, Math.min(190, (far / hops) * 0.42)), Math.min(from.y - HEIGHT * from.scale, goal.y - HEIGHT * goal.scale) - 8)),
        shape: him.shape,
        stone: him.stone,
        shape1: c.shape,
        stone1: c.stone,
        was: him.pose,
        began: 0,
        landed: 0,
      };
      him.on = null;
      wake();
    }

    function fly(now) {
      const f = flight;
      f.began = f.began || now;
      const q = clamp((now - f.began) / f.ms);
      f.goal = placeOf(f.to) || f.goal;
      const h = hop(f.from, f.goal, { hops: f.hops, height: f.height }, q);
      Object.assign(him, h.place, { shape: blend(f.shape, f.shape1, q), stone: blend(f.stone, f.stone1, q) });
      him.pose = now - f.began < 90 ? between(f.was, h.pose, (now - f.began) / 90) : h.pose;
      if (h.pose.landed > f.landed && q < 1) {
        f.landed = h.pose.landed;
        marks.push({ x: him.x, y: him.y, r: Math.max(4, 9 * him.scale), fill: him.shape, at: now });
      }
      if (q < 1) return;
      flight = null;
      Object.assign(him, { on: f.to, card: f.card, look: f.look, since: clock, from: him.pose });
    }

    function draw(now) {
      let trail = '';
      if (flight) fly(now);
      else if (him.on) {
        const p = placeOf(him.on);
        if (p) Object.assign(him, p);
        const t = clock - him.since;
        const goal = pose(him.look, t);
        him.pose = him.from && t < 0.22 ? between(him.from, goal, t / 0.22) : goal;
        if (him.look === 'steady' && p) {
          const edge = him.card ? him.card.getBoundingClientRect().left : 0;
          trail = '<g transform="translate(' + r1(him.x) + ' ' + r1(him.y - 100 * him.scale) + ') scale(' + him.scale.toFixed(4) + ')">' + stream(t, (him.x - edge) / him.scale - 60) + '</g>';
        }
      }
      marks = marks.filter((m) => now - m.at < MARK_MS);
      for (const m of marks) trail += '<circle cx="' + r1(m.x) + '" cy="' + r1(m.y + 6) + '" r="' + r1(m.r) + '" fill="' + m.fill + '" opacity="' + r1(1 - (now - m.at) / MARK_MS) + '"/>';
      dots.setAttribute('fill', him.shape);
      dots.innerHTML = trail;
      man.setAttribute('transform', 'translate(' + r1(him.x) + ' ' + r1(him.y - 100 * him.scale) + ') scale(' + him.scale.toFixed(4) + ')');
      body.setAttribute('fill', him.shape);
      stoneEl.setAttribute('fill', him.stone);
      // The feet stay on the ground line when he is pressed flat.
      const y = him.pose.y + 100 - him.pose.spine.base;
      body.setAttribute('d', figurePath(him.pose.spine));
      body.setAttribute('transform', 'translate(0 ' + r1(y) + ')');
      stoneEl.setAttribute('cx', String(r1(him.pose.stone.x)));
      stoneEl.setAttribute('cy', String(r1(him.pose.stone.y + y)));
    }

    function tick(now) {
      clock += last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      draw(now);
      frame = flight || now - touched < IDLE_MS ? w.requestAnimationFrame(tick) : 0;
    }
    function wake() {
      touched = w.performance.now();
      if (frame) return;
      last = 0;
      frame = w.requestAnimationFrame(tick);
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'resize'];
    for (const e of events) w.addEventListener(e, wake, { passive: true });

    function stop() {
      for (const e of events) w.removeEventListener(e, wake);
      if (frame) w.cancelAnimationFrame(frame);
      frame = 0;
      flight = null;
      shown = false;
      for (const el of hidden) el.style.visibility = '';
      hidden = [];
      layer.remove();
    }

    return { show, stop };
  }

  figureMotion.draw = { figurePath, pose, hop };
  window.figureMotion = figureMotion;
})();

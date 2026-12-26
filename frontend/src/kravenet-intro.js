// KRAVE NET intro. One canvas, no libraries, no per-frame blur or shadow.
const BG = '#040C1F';
const DURATION = 4.6;
const K = 'M78 185L180 85H288V437L645 85H884L532 425L933 863H680L403 550L287 657V861H187L78 751Z';
const N = 'M666 385L885 170L1220 565V85H1308L1408 180V765L1314 861H1242L849 392V688L666 485Z';
// [letter, mask polygon, reveal direction x, y, start point on that axis, end point]
const STROKES = [
  [0, [60,60, 288,60, 288,880, 60,880], 0,-1, -865, -80],
  [0, [288,60, 920,60, 532,425, 403,550, 288,437], .707,-.707, -110, 570],
  [0, [288,437, 532,425, 960,880, 650,880, 403,600, 288,700], .67,.74, 500, 1275],
  [1, [650,385, 885,150, 885,350, 849,392, 849,720, 650,490], 0,-1, -690, -168],
  [1, [849,392, 885,150, 1220,560, 1430,810, 1430,880, 1230,880], .645,.764, 800, 1455],
  [1, [1220,70, 1430,70, 1430,880, 1220,880], 0,-1, -865, -80],
];
const CX = 743, CY = 473;   // centre of the whole KN mark
const COLORS = ['#073EA2','#0567D8','#0586C7','#06B9E2','#5FE3FF','#FFFFFF'];

const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
const span = (t, a, b) => clamp((t - a) / (b - a));
const inOut = p => p < .5 ? 4*p*p*p : 1 - Math.pow(-2*p + 2, 3) / 2;
const out = p => 1 - Math.pow(1 - p, 3);

export function createIntro(canvas) {
  const ctx = canvas.getContext('2d');
  const paths = [new Path2D(K), new Path2D(N)];
  const kg = ctx.createLinearGradient(78, 700, 884, 300);
  kg.addColorStop(0, '#073EA2'); kg.addColorStop(.5, '#0586C7'); kg.addColorStop(1, '#06B9E2');
  const ng = ctx.createLinearGradient(666, 85, 1408, 861);
  ng.addColorStop(0, '#DDDEE0'); ng.addColorStop(.5, '#FAFAFA'); ng.addColorStop(1, '#C6C7C9');
  const fills = [kg, ng];
  let W, H, dpr, S, Z, layers, glow, filaments, columns;

  // Each light layer is a 1px-high strip stretched to full height: almost free to draw.
  function makeStrip(count, seed, maxW) {
    const c = document.createElement('canvas');
    c.width = 1600; c.height = 1;
    const g = c.getContext('2d');
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < count; i++) {
      const x = rnd() * 1600, w = 1 + Math.pow(rnd(), 4) * maxW;
      const white = rnd() < .07;
      const col = white ? COLORS[5] : COLORS[(rnd() * 5) | 0];
      const a = .3 + Math.pow(rnd(), 2) * .7;
      g.globalAlpha = a * .25; g.fillStyle = col; g.fillRect(x - w, 0, w * 3, 1);
      g.globalAlpha = a; g.fillRect(x, 0, w, 1);
    }
    return c;
  }

  // The whole KN cut into fine vertical threads, plus a 1px strip of their colours.
  function makeFilaments() {
    filaments = document.createElement('canvas');
    filaments.width = 1330; filaments.height = 778;
    const g = filaments.getContext('2d');
    g.translate(-78, -85);
    paths.forEach((p, i) => { g.fillStyle = fills[i]; g.fill(p); });
    g.setTransform(1, 0, 0, 1, 0, 0);
    columns = document.createElement('canvas');
    columns.width = 1330; columns.height = 1;
    const c = columns.getContext('2d');
    g.globalCompositeOperation = 'destination-out';
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x < 1330;) {
      const w = 3 + (rnd() * 11 | 0), gap = 2 + (rnd() * 8 | 0);
      const k = x + 78 < 900 - rnd() * 200;       // blue on the K side, silver on the N side
      c.globalAlpha = .4 + rnd() * .6;
      c.fillStyle = k ? COLORS[1 + (rnd() * 4 | 0)] : (rnd() < .5 ? '#DDDEE0' : '#FAFAFA');
      c.fillRect(x, 0, w, 1);
      g.fillRect(x + w, 0, gap, 778);
      x += w + gap;
    }
  }

  function resize() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    S = Math.min(H * .28 / 778, W * .7 / 1800);
    Z = Math.min(W * .84 / 1330, H * .72 / 778);   // size of the whole KN at full zoom
    makeFilaments();
    layers = [makeStrip(70, 11, 5), makeStrip(36, 29, 16), makeStrip(14, 47, 40)];
    glow = document.createElement('canvas'); glow.width = glow.height = 256;
    const g = glow.getContext('2d');
    const r = g.createRadialGradient(128,128,0,128,128,128);
    r.addColorStop(0, 'rgba(6,110,220,.30)'); r.addColorStop(1, 'rgba(6,110,220,0)');
    g.fillStyle = r; g.fillRect(0,0,256,256);
  }

  function poly(p) {
    ctx.beginPath(); ctx.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i+1]);
    ctx.closePath();
  }

  function build(t) {
    STROKES.forEach(([li, mask, dx, dy, from, to], i) => {
      const p = inOut(span(t, .08 + i * .15, .42 + i * .15));
      if (!p) return;
      const edge = from + (to - from) * p;
      ctx.save();
      poly(mask); ctx.clip();
      // keep only what lies behind the moving edge
      const ex = dx * edge, ey = dy * edge, px = -dy * 3000, py = dx * 3000, bx = dx * 3000, by = dy * 3000;
      poly([ex+px,ey+py, ex-px,ey-py, ex-px-bx,ey-py-by, ex+px-bx,ey+py-by]); ctx.clip();
      ctx.fillStyle = fills[li]; ctx.fill(paths[li]);
      if (p < 1) {           // soft light on the leading edge, inside the letter only
        ctx.clip(paths[li]);
        const l = ctx.createLinearGradient(ex, ey, ex - dx*120, ey - dy*120);
        l.addColorStop(0, `rgba(190,245,255,${.85 * (1 - p)})`); l.addColorStop(1, 'rgba(190,245,255,0)');
        ctx.fillStyle = l; ctx.fillRect(0, 0, 1500, 950);
      }
      ctx.restore();
    });
  }

  function mark(t) {
    if (t < 1.2) return build(t);
    paths.forEach((p, i) => { ctx.fillStyle = fills[i]; ctx.fill(p); });
    const s = span(t, 1.35, 2.15);
    if (s > 0 && s < 1) {
      const x = -300 + 2100 * inOut(s);
      ctx.save();
      const both = new Path2D(); both.addPath(paths[0]); both.addPath(paths[1]); ctx.clip(both);
      const l = ctx.createLinearGradient(x - 170, 0, x + 170, 120);
      l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.5, 'rgba(255,255,255,.55)'); l.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = l; ctx.fillRect(0, 0, 1500, 950);
      ctx.restore();
    }
  }

  function wordmark(t, scale) {
    const a = out(span(t, 1.05, 1.55)) * (1 - span(t, 2.2, 2.45));
    if (!a) return;
    const u = S * scale, size = 140 * u, y = H/2 + (1015 - CY) * u + (1 - out(span(t, 1.05, 1.55))) * 14;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.font = `800 ${size}px Montserrat, "Segoe UI", Arial, sans-serif`;
    ctx.textBaseline = 'middle';
    const chars = [...'KRAVE NET'], gap = size * .2;
    const widths = chars.map(c => ctx.measureText(c).width);
    const total = widths.reduce((s, w) => s + w, 0) + gap * (chars.length - 1);
    const stretch = 1330 * u / total;           // always as wide as the mark
    const silver = ctx.createLinearGradient(0, y - size/2, 0, y + size/2);
    silver.addColorStop(0, '#FFFFFF'); silver.addColorStop(1, '#C6C7C9');
    ctx.fillStyle = silver;
    ctx.translate(W/2 - 665 * u, y); ctx.scale(stretch, 1);
    let x = 0;
    chars.forEach((c, i) => { ctx.fillText(c, x, 0); x += widths[i] + gap; });
    ctx.restore();
    ctx.globalAlpha = a; ctx.fillStyle = silver;
    const len = Math.min(420 * u, W/2 - 700 * u - 8) * out(span(t, 1.15, 1.8));
    if (len > 0) for (const d of [-1, 1]) {
      const x0 = W/2 + d * 710 * u;
      ctx.beginPath(); ctx.moveTo(x0, y - 7*u); ctx.lineTo(x0 + d * len, y); ctx.lineTo(x0, y + 7*u); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function light(t) {
    const a = span(t, 2.95, 3.3) * (1 - span(t, 4.15, DURATION));
    if (!a) return;
    ctx.globalCompositeOperation = 'lighter';
    const open = out(span(t, 2.95, 3.55)), drift = span(t, 2.95, DURATION);
    layers.forEach((strip, i) => {
      const w = W * (.84 + .33 * open + drift * drift * (.5 + i * .55));
      ctx.globalAlpha = a * [1, .85, .65][i];
      ctx.drawImage(strip, W/2 - w/2 + (i - 1) * drift * 30, 0, w, H);
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function render(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1 - inOut(span(t, 4.05, DURATION));  // background fades to reveal the site
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;

    const zoom = inOut(span(t, 2.25, 2.95));
    const u = (S * (1 + .08 * span(t, 0, 2.3))) * (1 - zoom) + Z * zoom;
    const solid = 1 - span(t, 2.65, 2.95);
    if (solid > 0) {
      ctx.globalAlpha = out(span(t, .4, 1.4)) * (1 - span(t, 2.25, 2.7));
      const g = 2000 * u;
      ctx.drawImage(glow, W/2 - g/2, H/2 - g/2, g, g);
      ctx.save();
      ctx.globalAlpha = solid;
      ctx.translate(W/2, H/2); ctx.scale(u, u); ctx.translate(-CX, -CY);
      mark(t);
      ctx.restore();
    }
    // the whole KN turns into threads, which stretch off the top and bottom of the screen
    const thread = span(t, 2.6, 2.9) * (1 - span(t, 3.05, 3.3));
    if (thread > 0) {
      const tall = 1 + 5 * Math.pow(span(t, 2.85, 3.3), 2);
      const w = 1330 * u, h = 778 * u * tall;
      ctx.globalAlpha = thread;
      ctx.drawImage(filaments, W/2 - (CX - 78) * u, H/2 - h/2, w, h);
    }
    const column = span(t, 2.9, 3.15) * (1 - span(t, 3.25, 3.65));
    if (column > 0) {
      ctx.globalAlpha = column;
      const w = 1330 * u * (1 + .2 * span(t, 2.9, 3.65));
      ctx.drawImage(columns, W/2 - w/2, 0, w, H);
    }
    ctx.globalAlpha = 1;
    wordmark(t, 1 + .08 * span(t, 0, 2.3));
    light(t);
  }

  resize();
  return { render, resize };
}

/** Play the intro over the page. Returns a function that skips it. */
export function playIntro({ onDone, once = true } = {}) {
  let seen = false;
  try { seen = once && sessionStorage.getItem('kn-intro') === '1'; } catch {}
  if (seen) { onDone?.(); return () => {}; }

  const root = document.createElement('div');
  root.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;display:block;background:transparent';
  const skip = document.createElement('button');
  skip.textContent = 'Skip';
  skip.style.cssText = 'position:absolute;top:16px;right:16px;padding:8px 18px;border-radius:99px;border:1px solid #ffffff33;background:#040C1Fcc;color:#fff;cursor:pointer';
  root.style.background = BG;
  root.append(canvas, skip);
  document.body.append(root);
  const oldOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  const intro = createIntro(canvas);
  let raf = 0, done = false, t = 0, last = null;
  const onResize = () => { intro.resize(); intro.render(t); };
  addEventListener('resize', onResize);

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    removeEventListener('resize', onResize);
    document.documentElement.style.overflow = oldOverflow;
    root.remove();
    try { sessionStorage.setItem('kn-intro', '1'); } catch {}
    onDone?.();
  }
  skip.onclick = finish;

  function frame(now) {
    // never jump more than 1/30s, so a busy moment slows the intro instead of skipping it
    t += last === null ? 0 : Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (t > 4) root.style.background = 'transparent';
    intro.render(t);
    t < DURATION ? raf = requestAnimationFrame(frame) : finish();
  }

  // Start only after the page has finished loading, so loading work cannot freeze it.
  const loaded = document.readyState === 'complete' ? Promise.resolve()
    : new Promise(r => addEventListener('load', r, { once: true }));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  Promise.race([
    Promise.all([loaded, document.fonts?.load('800 40px Montserrat').catch(() => {})]),
    wait(2500),
  ]).then(() => wait(150)).then(() => {
    if (done) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      intro.render(2); setTimeout(finish, 900);
    } else raf = requestAnimationFrame(frame);
  });
  return finish;
}

// Hero background: PCB-style traces that "route" themselves on load, then idle with
// signal pulses travelling along them and a soft glow that follows the cursor.
// Honors prefers-reduced-motion (static board, no loop) and pauses when off-screen.

type Pt = { x: number; y: number };

interface Trace {
  pts: Pt[];
  cum: number[]; // cumulative length at each point
  total: number;
  delay: number; // ms before this trace starts routing
}

interface Pulse {
  t: Trace;
  d: number;
  speed: number; // px / s
}

const ACCENT = '61,224,255';
const GRID = 26;
const ROUTE_MS = 1500;

export function initCircuit(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let traces: Trace[] = [];
  let allPath = new Path2D();
  let base: HTMLCanvasElement | null = null;
  let startTime = 0;
  let routed = false;
  let raf = 0;
  let last = 0;
  let onScreen = true;
  let nextSpawn = 0;
  const pulses: Pulse[] = [];
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false, glow: 0 };

  /* ---------- generation ---------- */

  function generate(): Trace[] {
    const cols = Math.ceil(w / GRID);
    const rows = Math.ceil(h / GRID);
    const used = new Set<string>();
    const key = (c: number, r: number) => `${c},${r}`;
    const wide = w > 900;
    const target = Math.min(72, Math.round((w * h) / (wide ? 14000 : 20000)));
    const minCol = wide ? Math.floor(cols * 0.4) : 0;
    const out: Trace[] = [];
    const dirs: [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    let attempts = 0;
    while (out.length < target && attempts < target * 10) {
      attempts++;
      let c = minCol + Math.floor(Math.random() * (cols - minCol));
      let r = Math.floor(Math.random() * rows);
      if (used.has(key(c, r))) continue;

      let [dx, dy] = dirs[Math.floor(Math.random() * 4)];
      const cells: [number, number][] = [[c, r]];
      const local = new Set<string>([key(c, r)]);
      const segments = 2 + Math.floor(Math.random() * 3);
      let blocked = false;

      const step = (sx: number, sy: number) => {
        const nc = c + sx;
        const nr = r + sy;
        const k = key(nc, nr);
        if (nc < 0 || nr < 0 || nc > cols || nr > rows || used.has(k) || local.has(k)) {
          blocked = true;
          return;
        }
        c = nc;
        r = nr;
        local.add(k);
        cells.push([c, r]);
      };

      for (let s = 0; s < segments && !blocked; s++) {
        const len = 2 + Math.floor(Math.random() * 7);
        for (let i = 0; i < len && !blocked; i++) step(dx, dy);
        if (blocked || s === segments - 1) break;
        // 45° jog into a perpendicular direction, like real PCB routing
        const turn = Math.random() < 0.5 ? 1 : -1;
        const ndx = -dy * turn;
        const ndy = dx * turn;
        const diag = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < diag && !blocked; i++) step(dx + ndx, dy + ndy);
        dx = ndx;
        dy = ndy;
      }

      if (cells.length < 4) continue;
      // Reserve the cells plus a 1-cell keep-out so traces never touch
      for (const [a, b] of cells) {
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) used.add(key(a + ox, b + oy));
      }

      const pts = simplify(cells.map(([a, b]) => ({ x: a * GRID + 0.5, y: b * GRID + 0.5 })));
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      }
      out.push({ pts, cum, total: cum[cum.length - 1], delay: Math.random() * 550 });
    }
    return out;
  }

  function simplify(pts: Pt[]): Pt[] {
    if (pts.length < 3) return pts;
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = out[out.length - 1];
      const b = pts[i];
      const c = pts[i + 1];
      const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
      if (Math.abs(cross) > 0.01) out.push(b);
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /* ---------- geometry helpers ---------- */

  function pointAt(t: Trace, d: number): Pt {
    const dist = Math.max(0, Math.min(d, t.total));
    let i = 1;
    while (i < t.cum.length - 1 && t.cum[i] < dist) i++;
    const a = t.pts[i - 1];
    const b = t.pts[i];
    const seg = t.cum[i] - t.cum[i - 1] || 1;
    const k = (dist - t.cum[i - 1]) / seg;
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  }

  function tracePath(c: CanvasRenderingContext2D | Path2D, t: Trace, upTo = t.total) {
    c.moveTo(t.pts[0].x, t.pts[0].y);
    for (let i = 1; i < t.pts.length; i++) {
      if (t.cum[i] <= upTo) {
        c.lineTo(t.pts[i].x, t.pts[i].y);
      } else {
        const p = pointAt(t, upTo);
        c.lineTo(p.x, p.y);
        break;
      }
    }
  }

  /* ---------- drawing ---------- */

  function drawTrace(c: CanvasRenderingContext2D, t: Trace, progress: number) {
    const len = t.total * progress;
    c.beginPath();
    tracePath(c, t, len);
    c.strokeStyle = `rgba(${ACCENT},0.17)`;
    c.lineWidth = 1.2;
    c.stroke();

    // Start via
    const s = t.pts[0];
    c.beginPath();
    c.arc(s.x, s.y, 1.7, 0, Math.PI * 2);
    c.fillStyle = `rgba(${ACCENT},0.32)`;
    c.fill();

    // End pad appears once the trace has finished routing
    if (progress >= 1) {
      const e = t.pts[t.pts.length - 1];
      c.beginPath();
      c.arc(e.x, e.y, 2.6, 0, Math.PI * 2);
      c.fillStyle = '#06080c';
      c.fill();
      c.strokeStyle = `rgba(${ACCENT},0.4)`;
      c.lineWidth = 1.1;
      c.stroke();
    }
  }

  function cacheBase() {
    base = document.createElement('canvas');
    base.width = canvas.width;
    base.height = canvas.height;
    const b = base.getContext('2d');
    if (!b) return;
    b.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const t of traces) drawTrace(b, t, 1);
  }

  function drawPulse(p: Pulse) {
    // Fading tail
    for (let i = 10; i >= 1; i--) {
      const q = pointAt(p.t, p.d - i * 4);
      ctx!.beginPath();
      ctx!.arc(q.x, q.y, 1.4, 0, Math.PI * 2);
      ctx!.fillStyle = `rgba(${ACCENT},${0.5 * (1 - i / 11)})`;
      ctx!.fill();
    }
    const head = pointAt(p.t, p.d);
    const g = ctx!.createRadialGradient(head.x, head.y, 0, head.x, head.y, 9);
    g.addColorStop(0, `rgba(${ACCENT},0.95)`);
    g.addColorStop(0.35, `rgba(${ACCENT},0.35)`);
    g.addColorStop(1, `rgba(${ACCENT},0)`);
    ctx!.fillStyle = g;
    ctx!.beginPath();
    ctx!.arc(head.x, head.y, 9, 0, Math.PI * 2);
    ctx!.fill();
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    ctx!.clearRect(0, 0, w, h);

    if (!routed) {
      let done = true;
      for (const t of traces) {
        const p = Math.min(1, Math.max(0, (now - startTime - t.delay) / ROUTE_MS));
        if (p < 1) done = false;
        const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
        if (eased > 0) drawTrace(ctx!, t, eased);
      }
      if (done) {
        routed = true;
        cacheBase();
      }
    } else if (base) {
      ctx!.drawImage(base, 0, 0, w, h);
    }

    // Cursor glow: re-stroke every trace with a radial gradient around the pointer
    if (finePointer) {
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
      pointer.glow += ((pointer.inside ? 1 : 0) - pointer.glow) * 0.08;
      if (pointer.glow > 0.01 && routed) {
        const g = ctx!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
        g.addColorStop(0, `rgba(${ACCENT},${0.85 * pointer.glow})`);
        g.addColorStop(1, `rgba(${ACCENT},0)`);
        ctx!.strokeStyle = g;
        ctx!.lineWidth = 1.5;
        ctx!.stroke(allPath);
      }
    }

    // Signal pulses
    if (routed && traces.length) {
      if (now > nextSpawn && pulses.length < 7) {
        const t = traces[Math.floor(Math.random() * traces.length)];
        pulses.push({ t, d: 0, speed: 110 + Math.random() * 120 });
        nextSpawn = now + 380 + Math.random() * 700;
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.d += p.speed * dt;
        if (p.d - 44 > p.t.total) {
          pulses.splice(i, 1);
          continue;
        }
        drawPulse(p);
      }
    }

    schedule();
  }

  function schedule() {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
  }

  /* ---------- setup ---------- */

  function build() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    traces = generate();
    allPath = new Path2D();
    for (const t of traces) tracePath(allPath, t);
    pulses.length = 0;
    base = null;

    if (reduceMotion) {
      // Static board, drawn once, no animation loop
      routed = true;
      cacheBase();
      ctx!.clearRect(0, 0, w, h);
      if (base) ctx!.drawImage(base, 0, 0, w, h);
      return;
    }

    routed = false;
    startTime = performance.now();
    last = 0;
    schedule();
  }

  build();

  if (!reduceMotion) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      schedule();
    }).observe(canvas);

    document.addEventListener('visibilitychange', () => {
      last = 0;
      schedule();
    });

    if (finePointer) {
      window.addEventListener(
        'pointermove',
        (e) => {
          const r = canvas.getBoundingClientRect();
          pointer.tx = e.clientX - r.left;
          pointer.ty = e.clientY - r.top;
          pointer.inside = pointer.ty >= 0 && pointer.ty <= r.height;
          if (pointer.glow < 0.02) {
            pointer.x = pointer.tx;
            pointer.y = pointer.ty;
          }
        },
        { passive: true },
      );
      document.documentElement.addEventListener('pointerleave', () => (pointer.inside = false));
    }
  }

  // Rebuild on meaningful size changes (ignore mobile URL-bar height jitter)
  let lastW = w;
  let lastH = h;
  let resizeTimer = 0;
  new ResizeObserver(() => {
    const rect = canvas.getBoundingClientRect();
    if (Math.abs(rect.width - lastW) < 40 && Math.abs(rect.height - lastH) < 140) return;
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      lastW = rect.width;
      lastH = rect.height;
      build();
    }, 160);
  }).observe(canvas);
}

import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
}

const BG_COLOR = '#040C1F';

// Strictly brand-matched streak colors (no red, orange, or yellow)
const STREAK_COLORS = [
  '#073EA2',
  '#0567D8',
  '#0586C7',
  '#06B9E2',
  '#5FE3FF',
  '#C6C7C9',
  '#FFFFFF',
] as const;

const K_FILAMENT_COLORS = ['#073EA2', '#0586C7', '#06B9E2', '#5FE3FF'];
const N_FILAMENT_COLORS = ['#FAFAFA', '#DDDEE0', '#C6C7C9'];

// Deterministic PRNG (Mulberry32) so every play produces identical streaks
function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Filament {
  strokeIdx: number; // 0=K-bar, 1=K-up, 2=K-down, 3=N-left, 4=N-diag, 5=N-right
  nx: number; // normalized [0..400] in SVG space
  nyTop: number;
  nyBottom: number;
  width: number;
  color: string;
  alpha: number;
  driftX: number;
}

interface SpectrumStreak {
  baseNormX: number; // -0.5..0.5 around center
  direction: number; // -1 or +1
  width: number; // 1..30px
  speed: number;
  parallax: number;
  color: string;
  alpha: number;
  glow: number;
}

// SVG stroke paths matching public/krave-net-mark.svg (viewBox 0 0 400 220)
const STROKE_PATHS = [
  // 0: K left vertical bar
  'M46 20 L80 20 L80 200 L46 200 L22 176 L22 44 Z',
  // 1: K upper diagonal
  'M80 96 L154 20 L204 20 L114 110 L80 110 Z',
  // 2: K lower diagonal
  'M80 110 L116 110 L198 200 L146 200 L80 126 Z',
  // 3: N left interlocking piece
  'M196 108 L226 78 L226 146 L196 116 Z',
  // 4: N diagonal
  'M226 20 L262 20 L330 132 L330 200 L298 200 L226 84 Z',
  // 5: N right vertical bar
  'M330 20 L354 20 L378 44 L378 176 L354 200 L330 200 Z',
] as const;

// Vertical span & x-range for each stroke in SVG 400x220 coordinates
const STROKE_BOUNDS = [
  { xMin: 22, xMax: 80, yMin: 20, yMax: 200 },
  { xMin: 80, xMax: 204, yMin: 20, yMax: 110 },
  { xMin: 80, xMax: 198, yMin: 110, yMax: 200 },
  { xMin: 196, xMax: 226, yMin: 78, yMax: 146 },
  { xMin: 226, xMax: 330, yMin: 20, yMax: 200 },
  { xMin: 330, xMax: 378, yMin: 20, yMax: 200 },
];

function buildFilaments(seed: number): Filament[] {
  const rng = createSeededRng(seed);
  const filaments: Filament[] = [];
  const counts = [46, 32, 32, 16, 36, 38];

  counts.forEach((count, strokeIdx) => {
    const b = STROKE_BOUNDS[strokeIdx];
    const isK = strokeIdx <= 2;
    const palette = isK ? K_FILAMENT_COLORS : N_FILAMENT_COLORS;

    for (let i = 0; i < count; i += 1) {
      const t = (i + rng() * 0.7) / count;
      const nx = b.xMin + t * (b.xMax - b.xMin);
      const span = b.yMax - b.yMin;
      const nyTop = b.yMin + rng() * span * 0.16;
      const nyBottom = b.yMax - rng() * span * 0.16;

      filaments.push({
        strokeIdx,
        nx,
        nyTop,
        nyBottom,
        width: 1.1 + rng() * 1.9,
        color: palette[Math.floor(rng() * palette.length)],
        alpha: 0.65 + rng() * 0.35,
        driftX: (rng() - 0.5) * 18,
      });
    }
  });

  return filaments;
}

function buildSpectrumStreaks(seed: number): SpectrumStreak[] {
  const rng = createSeededRng(seed);
  const streaks: SpectrumStreak[] = [];
  const total = 150;

  for (let i = 0; i < total; i += 1) {
    const spread = (rng() - 0.5) * 0.92;
    const direction = spread === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(spread);
    const widthBias = Math.pow(rng(), 2.1); // more thin streaks, fewer thick 30px streaks
    streaks.push({
      baseNormX: spread,
      direction,
      width: 1 + widthBias * 29, // 1px..30px
      speed: 0.55 + rng() * 1.45,
      parallax: 0.4 + rng() * 1.3,
      color: STREAK_COLORS[Math.floor(rng() * STREAK_COLORS.length)],
      alpha: 0.3 + rng() * 0.7,
      glow: 6 + rng() * 18,
    });
  }

  return streaks;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const leftLineRef = useRef<HTMLDivElement>(null);
  const rightLineRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  // Directional clip-path refs
  const clipKBarRef = useRef<SVGRectElement>(null);
  const clipKUpRef = useRef<SVGRectElement>(null);
  const clipKDownRef = useRef<SVGRectElement>(null);
  const clipNLeftRef = useRef<SVGRectElement>(null);
  const clipNDiagRef = useRef<SVGRectElement>(null);
  const clipNRightRef = useRef<SVGRectElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const unlockScroll = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    unlockScroll();
    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    onComplete();
  }, [onComplete, unlockScroll]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    tlRef.current?.kill();
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  useEffect(() => {
    let rafId = 0;

    // Lock scrolling during the intro
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced-motion path: show static logo briefly, then fade out
    if (prefersReduced) {
      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;

      if (clipKBarRef.current) gsap.set(clipKBarRef.current, { attr: { y: 18, height: 184 } });
      if (clipKUpRef.current) gsap.set(clipKUpRef.current, { attr: { width: 200 } });
      if (clipKDownRef.current) gsap.set(clipKDownRef.current, { attr: { width: 200 } });
      if (clipNLeftRef.current) gsap.set(clipNLeftRef.current, { attr: { y: 74, height: 76 } });
      if (clipNDiagRef.current) gsap.set(clipNDiagRef.current, { attr: { height: 184 } });
      if (clipNRightRef.current) gsap.set(clipNRightRef.current, { attr: { y: 18, height: 184 } });

      if (svgWrapRef.current) gsap.set(svgWrapRef.current, { opacity: 1 });
      if (wordmarkRef.current) gsap.set(wordmarkRef.current, { opacity: 1 });
      if (leftLineRef.current) gsap.set(leftLineRef.current, { scaleX: 1, opacity: 1 });
      if (rightLineRef.current) gsap.set(rightLineRef.current, { scaleX: 1, opacity: 1 });

      if (rootRef.current) {
        tl.to(rootRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.75,
          ease: 'power1.inOut',
        });
      }

      return () => {
        tl.kill();
        unlockScroll();
      };
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;
    if (!canvas || !ctx) {
      finishIntro();
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Build deterministic filaments & streaks once with fixed seeds
    const filaments = buildFilaments(20260401);
    const streaks = buildSpectrumStreaks(20261225);
    const clipPaths2D =
      typeof Path2D !== 'undefined'
        ? STROKE_PATHS.map((d) => new Path2D(d))
        : null;

    // GSAP-driven canvas state
    const fx = {
      filamentAlpha: 0, // Stage 3 visibility
      dissolveProgress: 0, // 0 -> 1 right-to-left dissolve of strokes 5..1
      cameraZoom: 1.18, // accelerates into left bar of K
      cameraFocusX: 0, // 0 = mark center, 1 = centered on K left bar (x=51 in 400)
      columnStretch: 0, // 0..1 stretches K left filaments past top/bottom of screen
      burstAlpha: 0, // Stage 4 visibility
      burstExpand: 0, // 0..1 outward expansion
      gapExpand: 0, // 0..1 widening black gaps toward 3.50s
      exitThin: 0, // 0..1 outer streaks thin out to single center cyan beam
      centerBeamWidth: 4, // 4 -> screen width
      centerBeamAlpha: 0, // 0 -> 1 -> 0
    };

    const getMarkBox = () => {
      const targetH = Math.min(height * 0.28, width * 0.7 * (220 / 400));
      const markH = targetH;
      const markW = markH * (400 / 220);
      return { markW, markH };
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Stage 3: Light Filaments inside K & N + Camera acceleration into K left bar
      if (fx.filamentAlpha > 0.01) {
        const { markW } = getMarkBox();
        const scale = (markW / 400) * fx.cameraZoom;
        // Center of mark is x=200; K left bar center is x=51
        const focusSvgX = 200 + (51 - 200) * fx.cameraFocusX;
        const focusSvgY = 110;

        ctx.save();
        ctx.translate(cx - focusSvgX * scale, cy - focusSvgY * scale);
        ctx.scale(scale, scale);

        // Clip filaments to exact SVG stroke paths until column stretches past screen
        const useClip = fx.columnStretch < 0.25 && clipPaths2D !== null;

        for (let s = 0; s < 6; s += 1) {
          // Right-to-left dissolve: stroke 5 dissolves first, stroke 0 (K-bar) stays!
          let strokeVis = 1;
          if (s > 0) {
            const order = (5 - s) / 5; // 0 for s=5, 0.8 for s=1
            const localDissolve = Math.max(
              0,
              Math.min(1, (fx.dissolveProgress - order * 0.65) / 0.35),
            );
            strokeVis = 1 - localDissolve;
          }
          if (strokeVis <= 0.02) continue;

          ctx.save();
          if (useClip && clipPaths2D) {
            ctx.clip(clipPaths2D[s]);
          }

          for (let i = 0; i < filaments.length; i += 1) {
            const f = filaments[i];
            if (f.strokeIdx !== s) continue;

            const stretch = s === 0 ? fx.columnStretch * 420 : 0;
            const y1 = f.nyTop - stretch;
            const y2 = f.nyBottom + stretch;
            const x = f.nx + (1 - strokeVis) * f.driftX;

            ctx.globalAlpha = fx.filamentAlpha * f.alpha * strokeVis;
            ctx.strokeStyle = f.color;
            ctx.lineWidth = f.width / Math.max(1, fx.cameraZoom * 0.45);
            ctx.beginPath();
            ctx.moveTo(x, y1);
            ctx.lineTo(x, y2);
            ctx.stroke();
          }

          ctx.restore();
        }

        ctx.restore();
      }

      // Stage 4: Light Spectrum Burst (1px..30px streaks, parallax, widening #040C1F gaps)
      if (fx.burstAlpha > 0.01) {
        ctx.save();
        for (let i = 0; i < streaks.length; i += 1) {
          const st = streaks[i];
          const outerFactor = Math.min(1, Math.abs(st.baseNormX) * 2.2);
          const thinFade = 1 - fx.exitThin * Math.pow(outerFactor, 0.65);
          if (thinFade <= 0.02) continue;

          // Outward drift from center with parallax
          const expandOffset =
            st.baseNormX * width * (0.14 + fx.burstExpand * 1.15 * st.parallax) +
            st.direction * fx.gapExpand * width * 0.22 * st.speed;

          const x = cx + expandOffset;
          if (x < -40 || x > width + 40) continue;

          const w = Math.max(
            0.8,
            st.width * (1 - fx.gapExpand * 0.32) * (1 - fx.exitThin * outerFactor * 0.75),
          );

          ctx.globalAlpha = fx.burstAlpha * st.alpha * thinFade;
          ctx.fillStyle = st.color;
          ctx.shadowColor = st.color;
          ctx.shadowBlur = st.glow;
          ctx.fillRect(x - w / 2, 0, w, height);
        }
        ctx.restore();
      }

      // Stage 5: Single bright cyan beam in center -> widens with soft glow -> fades
      if (fx.centerBeamAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = fx.centerBeamAlpha;
        const beamW = fx.centerBeamWidth;

        // Soft outer cyan halo
        const halo = ctx.createLinearGradient(
          cx - beamW * 1.4,
          0,
          cx + beamW * 1.4,
          0,
        );
        halo.addColorStop(0, 'rgba(6, 185, 226, 0)');
        halo.addColorStop(0.35, 'rgba(6, 185, 226, 0.45)');
        halo.addColorStop(0.5, 'rgba(95, 227, 255, 0.95)');
        halo.addColorStop(0.65, 'rgba(6, 185, 226, 0.45)');
        halo.addColorStop(1, 'rgba(6, 185, 226, 0)');

        ctx.fillStyle = halo;
        ctx.fillRect(cx - beamW * 1.4, 0, beamW * 2.8, height);

        // Crisp bright core
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#5FE3FF';
        ctx.shadowBlur = 24;
        ctx.fillRect(cx - Math.min(beamW * 0.18, 12), 0, Math.min(beamW * 0.36, 24), height);
        ctx.restore();
      }
    };

    const tick = () => {
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Master 4.10s GSAP Timeline
    try {
      const tl = gsap.timeline({
        onComplete: finishIntro,
      });
      tlRef.current = tl;

      // Skip button subtle reveal
      if (skipBtnRef.current) {
        tl.fromTo(
          skipBtnRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power1.out' },
          0.15,
        );
      }

      // 1) 0.00-0.70s: STROKE-BY-STROKE BUILD via directional clip-paths
      if (clipKBarRef.current) {
        tl.fromTo(
          clipKBarRef.current,
          { attr: { y: 202, height: 0 } },
          { attr: { y: 18, height: 184 }, duration: 0.16, ease: 'power3.out' },
          0.0,
        );
      }
      if (clipKUpRef.current) {
        tl.fromTo(
          clipKUpRef.current,
          { attr: { width: 0 } },
          { attr: { width: 200 }, duration: 0.15, ease: 'power2.out' },
          0.13,
        );
      }
      if (clipKDownRef.current) {
        tl.fromTo(
          clipKDownRef.current,
          { attr: { width: 0 } },
          { attr: { width: 200 }, duration: 0.15, ease: 'power2.out' },
          0.25,
        );
      }
      if (clipNLeftRef.current) {
        tl.fromTo(
          clipNLeftRef.current,
          { attr: { y: 150, height: 0 } },
          { attr: { y: 74, height: 76 }, duration: 0.13, ease: 'power2.out' },
          0.37,
        );
      }
      if (clipNDiagRef.current) {
        tl.fromTo(
          clipNDiagRef.current,
          { attr: { height: 0 } },
          { attr: { height: 184 }, duration: 0.14, ease: 'power2.out' },
          0.47,
        );
      }
      if (clipNRightRef.current) {
        tl.fromTo(
          clipNRightRef.current,
          { attr: { y: 202, height: 0 } },
          { attr: { y: 18, height: 184 }, duration: 0.14, ease: 'power3.out' },
          0.56,
        );
      }

      // 2) 0.70-1.90s: HOLD AND SLOW PUSH-IN (1.00 -> 1.18) + KRAVE NET & tapered lines
      if (stageWrapRef.current) {
        tl.fromTo(
          stageWrapRef.current,
          { scale: 1.0 },
          { scale: 1.18, duration: 1.2, ease: 'power1.inOut' },
          0.7,
        );
      }
      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          0.78,
        );
      }
      if (leftLineRef.current) {
        tl.fromTo(
          leftLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0.84,
        );
      }
      if (rightLineRef.current) {
        tl.fromTo(
          rightLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0.84,
        );
      }

      // 3) 1.90-2.45s: SHATTER INTO LIGHT STRANDS & accelerate into K left bar
      if (wordmarkRef.current) {
        tl.to(wordmarkRef.current, { opacity: 0, duration: 0.18, ease: 'power2.in' }, 1.9);
      }
      if (leftLineRef.current) {
        tl.to(leftLineRef.current, { opacity: 0, duration: 0.18, ease: 'power2.in' }, 1.9);
      }
      if (rightLineRef.current) {
        tl.to(rightLineRef.current, { opacity: 0, duration: 0.18, ease: 'power2.in' }, 1.9);
      }
      if (svgWrapRef.current) {
        tl.to(svgWrapRef.current, { opacity: 0, duration: 0.18, ease: 'power2.out' }, 1.94);
      }

      tl.to(fx, { filamentAlpha: 1, duration: 0.15, ease: 'power2.out' }, 1.9)
        .to(fx, { dissolveProgress: 1, duration: 0.38, ease: 'power2.in' }, 1.98)
        .to(fx, { cameraFocusX: 1, duration: 0.42, ease: 'power3.in' }, 1.98)
        .to(fx, { cameraZoom: 4.8, duration: 0.45, ease: 'power3.in' }, 2.0)
        .to(fx, { columnStretch: 1, duration: 0.32, ease: 'power2.in' }, 2.13);

      // 4) 2.45-3.50s: LIGHT SPECTRUM BURST
      tl.to(fx, { filamentAlpha: 0, duration: 0.15, ease: 'power1.out' }, 2.45)
        .to(fx, { burstAlpha: 1, duration: 0.16, ease: 'power2.out' }, 2.45)
        .to(fx, { burstExpand: 1, duration: 1.05, ease: 'power2.out' }, 2.45)
        .to(fx, { gapExpand: 1, duration: 0.72, ease: 'power2.in' }, 2.78);

      // 5) 3.50-4.10s: EXIT (thin to center cyan beam -> widen with glow -> fade to home)
      tl.to(fx, { exitThin: 1, duration: 0.28, ease: 'power2.inOut' }, 3.5)
        .to(fx, { burstAlpha: 0, duration: 0.22, ease: 'power2.in' }, 3.58)
        .to(fx, { centerBeamAlpha: 1, duration: 0.16, ease: 'power2.out' }, 3.52)
        .to(
          fx,
          { centerBeamWidth: 260, duration: 0.26, ease: 'power2.out' },
          3.68,
        )
        .to(
          fx,
          { centerBeamAlpha: 0, duration: 0.2, ease: 'power2.inOut' },
          3.86,
        );

      if (skipBtnRef.current) {
        tl.to(skipBtnRef.current, { opacity: 0, duration: 0.18 }, 3.55);
      }

      if (rootRef.current) {
        tl.to(
          rootRef.current,
          { opacity: 0, duration: 0.26, ease: 'power2.inOut' },
          3.84,
        );
      }
    } catch {
      finishIntro();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      tlRef.current?.kill();
      unlockScroll();
    };
  }, [finishIntro, unlockScroll]);

  return (
    <div
      ref={rootRef}
      aria-label="KraveNet Cinematic Intro"
      style={{ backgroundColor: BG_COLOR }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* 60fps Canvas for Stage 3 Filaments, Stage 4 Light Spectrum Burst & Stage 5 Beam */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
      />

      {/* Stage 1 & 2: Centered SVG Mark + KRAVE NET Wordmark */}
      <div
        ref={stageWrapRef}
        className="relative z-10 flex flex-col items-center justify-center px-6"
      >
        <div
          ref={svgWrapRef}
          className="h-[28vh] w-auto max-w-[70vw]"
        >
          <svg
            viewBox="0 0 400 220"
            fill="none"
            className="h-full w-auto max-w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="intro-k-grad" x1="20" y1="110" x2="210" y2="110" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#073EA2" />
                <stop offset="55%" stopColor="#0586C7" />
                <stop offset="100%" stopColor="#06B9E2" />
              </linearGradient>
              <linearGradient id="intro-n-grad" x1="200" y1="20" x2="380" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FAFAFA" />
                <stop offset="55%" stopColor="#DDDEE0" />
                <stop offset="100%" stopColor="#C6C7C9" />
              </linearGradient>

              {/* Soft 3D overlap shadow filters */}
              <filter id="intro-shadow-blue" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="-4" dy="3" stdDeviation="3.5" floodColor="#052A6E" floodOpacity="0.85" />
              </filter>
              <filter id="intro-shadow-silver" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="-4" dy="3" stdDeviation="3.5" floodColor="#8E9199" floodOpacity="0.75" />
              </filter>

              {/* Directional Clip Paths for Stroke-by-Stroke Ribbon Build */}
              <clipPath id="clip-k-bar">
                <rect ref={clipKBarRef} x="18" y="202" width="66" height="0" />
              </clipPath>
              <clipPath id="clip-k-up">
                <rect
                  ref={clipKUpRef}
                  x="76"
                  y="74"
                  width="0"
                  height="64"
                  transform="rotate(-43 80 108)"
                />
              </clipPath>
              <clipPath id="clip-k-down">
                <rect
                  ref={clipKDownRef}
                  x="76"
                  y="82"
                  width="0"
                  height="64"
                  transform="rotate(44 80 112)"
                />
              </clipPath>
              <clipPath id="clip-n-left">
                <rect ref={clipNLeftRef} x="192" y="150" width="38" height="0" />
              </clipPath>
              <clipPath id="clip-n-diag">
                <rect ref={clipNDiagRef} x="220" y="18" width="116" height="0" />
              </clipPath>
              <clipPath id="clip-n-right">
                <rect ref={clipNRightRef} x="326" y="202" width="56" height="0" />
              </clipPath>
            </defs>

            {/* #letter-k strokes with layered 3D overlap shadows */}
            <g id="letter-k">
              <path
                d={STROKE_PATHS[0]}
                fill="url(#intro-k-grad)"
                clipPath="url(#clip-k-bar)"
              />
              <path
                d={STROKE_PATHS[1]}
                fill="url(#intro-k-grad)"
                clipPath="url(#clip-k-up)"
                filter="url(#intro-shadow-blue)"
              />
              <path
                d={STROKE_PATHS[2]}
                fill="url(#intro-k-grad)"
                clipPath="url(#clip-k-down)"
                filter="url(#intro-shadow-blue)"
              />
            </g>

            {/* #letter-n strokes with layered 3D overlap shadows */}
            <g id="letter-n">
              <path
                d={STROKE_PATHS[3]}
                fill="url(#intro-n-grad)"
                clipPath="url(#clip-n-left)"
              />
              <path
                d={STROKE_PATHS[4]}
                fill="url(#intro-n-grad)"
                clipPath="url(#clip-n-diag)"
                filter="url(#intro-shadow-silver)"
              />
              <path
                d={STROKE_PATHS[5]}
                fill="url(#intro-n-grad)"
                clipPath="url(#clip-n-right)"
                filter="url(#intro-shadow-silver)"
              />
            </g>
          </svg>
        </div>

        {/* "KRAVE NET" + Tapered Flanking Lines (Stage 2: 0.70-1.90s) */}
        <div className="mt-4 flex w-full max-w-[82vw] items-center justify-center gap-3 sm:gap-5">
          <div
            ref={leftLineRef}
            style={{
              opacity: 0,
              transformOrigin: 'right center',
              background:
                'linear-gradient(90deg, rgba(221,222,224,0) 0%, rgba(221,222,224,0.85) 100%)',
            }}
            className="h-[2px] w-14 rounded-full sm:w-28"
          />
          <div
            ref={wordmarkRef}
            style={{ opacity: 0 }}
            className="whitespace-nowrap font-display text-base font-bold tracking-[0.38em] text-[#DDDEE0] uppercase sm:text-xl md:text-2xl"
          >
            KRAVE NET
          </div>
          <div
            ref={rightLineRef}
            style={{
              opacity: 0,
              transformOrigin: 'left center',
              background:
                'linear-gradient(90deg, rgba(221,222,224,0.85) 0%, rgba(221,222,224,0) 100%)',
            }}
            className="h-[2px] w-14 rounded-full sm:w-28"
          />
        </div>
      </div>

      {/* Skip Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        style={{ opacity: 0 }}
        className="fixed right-5 top-5 z-20 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 font-sans text-xs font-medium text-[#DDDEE0] backdrop-blur-md transition hover:border-white/40 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#06B9E2]/60"
      >
        Skip
      </button>
    </div>
  );
}

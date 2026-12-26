import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
}

const BG_COLOR = '#040C1F';

// Exact letter paths from Rule 1 (viewBox="60 60 1370 830")
const PATH_K =
  'M78 185L180 85H288V437L645 85H884L532 425L933 863H680L403 550L287 657V861H187L78 751Z';
const PATH_N =
  'M666 385L885 170L1220 565V85H1308L1408 180V765L1314 861H1242L849 392V688L666 485Z';

// Exact stroke clip polygons from Rule 2
const CLIP_POLYGONS = {
  k1: '60,60 288,60 288,880 60,880',
  k2: '288,60 920,60 532,425 403,550 288,437',
  k3: '288,437 532,425 960,880 650,880 403,600 288,700',
  n1: '650,385 885,150 885,350 849,392 849,720 650,490',
  n2: '849,392 885,150 1220,560 1430,810 1430,880 1230,880',
  n3: '1220,70 1430,70 1430,880 1220,880',
} as const;

// Stage D colors: #073EA2, #0567D8, #06B9E2, #5FE3FF, and only a few white
const SPECTRUM_COLORS = [
  '#073EA2',
  '#073EA2',
  '#073EA2',
  '#0567D8',
  '#0567D8',
  '#0567D8',
  '#06B9E2',
  '#06B9E2',
  '#5FE3FF',
  '#5FE3FF',
  '#FFFFFF',
] as const;

const K_FILAMENT_COLORS = ['#073EA2', '#0586C7', '#06B9E2', '#5FE3FF'];
const N_FILAMENT_COLORS = ['#DDDEE0', '#FAFAFA', '#C6C7C9'];

// Exact cubic-bezier(0.65, 0, 0.35, 1) easing solver for GSAP
function cubicBezier(p1x: number, p1y: number, p2x: number, p2y: number) {
  const sampleX = (t: number) =>
    3 * (1 - t) * (1 - t) * t * p1x +
    3 * (1 - t) * t * t * p2x +
    t * t * t;
  const sampleY = (t: number) =>
    3 * (1 - t) * (1 - t) * t * p1y +
    3 * (1 - t) * t * t * p2y +
    t * t * t;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 14; i += 1) {
      t = (lo + hi) * 0.5;
      const est = sampleX(t);
      if (est < x) lo = t;
      else hi = t;
    }
    return sampleY(t);
  };
}

const EASE_BUILD = cubicBezier(0.65, 0, 0.35, 1);

// Deterministic PRNG (Mulberry32)
function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ZoomFilament {
  isK: boolean;
  svgX: number; // 78..1408
  svgYTop: number;
  svgYBot: number;
  width: number;
  color: string;
  alpha: number;
}

interface LightStrand {
  baseNormX: number; // clustered non-uniform offset -0.5..0.5
  width: number; // most 1-3px, some 6-14px, few 24px
  layer: 0 | 1 | 2; // 3 depth layers
  speed: number;
  opacity: number; // 0.2..1.0
  color: string;
  glowRadius: number;
}

function buildZoomFilaments(seed: number): ZoomFilament[] {
  const rng = createSeededRng(seed);
  const items: ZoomFilament[] = [];

  // Fine filaments across K (x: 78..933) and N (x: 666..1408)
  for (let i = 0; i < 160; i += 1) {
    const svgX = 78 + rng() * (933 - 78);
    items.push({
      isK: true,
      svgX,
      svgYTop: 85 + rng() * 140,
      svgYBot: 863 - rng() * 140,
      width: 1.5 + rng() * 3.5,
      color: K_FILAMENT_COLORS[Math.floor(rng() * K_FILAMENT_COLORS.length)],
      alpha: 0.45 + rng() * 0.55,
    });
  }

  for (let i = 0; i < 120; i += 1) {
    const svgX = 666 + rng() * (1408 - 666);
    items.push({
      isK: false,
      svgX,
      svgYTop: 85 + rng() * 160,
      svgYBot: 861 - rng() * 160,
      width: 1.5 + rng() * 3.2,
      color: N_FILAMENT_COLORS[Math.floor(rng() * N_FILAMENT_COLORS.length)],
      alpha: 0.4 + rng() * 0.55,
    });
  }

  return items;
}

function buildSpectrumStrands(seed: number): LightStrand[] {
  const rng = createSeededRng(seed);
  const strands: LightStrand[] = [];
  const count = 220;

  // Non-uniform sparse clusters so >=45% of screen stays dark (#040C1F)
  const clusters = [-0.46, -0.32, -0.19, -0.07, 0.06, 0.18, 0.31, 0.45];

  for (let i = 0; i < count; i += 1) {
    const cluster = clusters[Math.floor(rng() * clusters.length)];
    const jitter = (rng() - 0.5) * 0.055;
    const baseNormX = Math.max(-0.54, Math.min(0.54, cluster + jitter));

    const r = rng();
    let width: number;
    if (r < 0.72) {
      width = 1 + rng() * 2; // most 1-3px
    } else if (r < 0.94) {
      width = 6 + rng() * 8; // some 6-14px
    } else {
      width = 20 + rng() * 4; // very few up to 24px
    }

    const layer = (i % 3) as 0 | 1 | 2;
    const layerSpeed = layer === 0 ? 0.55 : layer === 1 ? 1.05 : 1.75;

    strands.push({
      baseNormX,
      width,
      layer,
      speed: layerSpeed * (0.85 + rng() * 0.35),
      opacity: 0.2 + rng() * 0.8,
      color: SPECTRUM_COLORS[Math.floor(rng() * SPECTRUM_COLORS.length)],
      glowRadius: 8 + width * 1.4 + rng() * 14,
    });
  }

  return strands;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const markWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const fullLogoRef = useRef<SVGGElement>(null);
  const maskedBuildRef = useRef<SVGGElement>(null);
  const sheenRef = useRef<SVGRectElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const leftLineRef = useRef<HTMLDivElement>(null);
  const rightLineRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  // Reveal clip rects & leading-edge light lines
  const revK1Ref = useRef<SVGRectElement>(null);
  const edgeK1Ref = useRef<SVGLineElement>(null);
  const revK2Ref = useRef<SVGRectElement>(null);
  const edgeK2Ref = useRef<SVGLineElement>(null);
  const revK3Ref = useRef<SVGRectElement>(null);
  const edgeK3Ref = useRef<SVGLineElement>(null);
  const revN1Ref = useRef<SVGRectElement>(null);
  const edgeN1Ref = useRef<SVGLineElement>(null);
  const revN2Ref = useRef<SVGRectElement>(null);
  const edgeN2Ref = useRef<SVGLineElement>(null);
  const revN3Ref = useRef<SVGRectElement>(null);
  const edgeN3Ref = useRef<SVGLineElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const unlockScrollAndResetShell = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    const appShell = document.querySelector<HTMLElement>('[data-app-shell]');
    if (appShell) {
      gsap.set(appShell, { clearProps: 'transform,opacity' });
    }
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    unlockScrollAndResetShell();
    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    onComplete();
  }, [onComplete, unlockScrollAndResetShell]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    tlRef.current?.kill();
    const appShell = document.querySelector<HTMLElement>('[data-app-shell]');
    if (appShell) {
      gsap.to(appShell, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' });
    }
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

    // Lock scrolling & ensure Montserrat 800 loads immediately
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    void document.fonts?.load('800 32px Montserrat');

    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }

    const appShell = document.querySelector<HTMLElement>('[data-app-shell]');
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;
      if (maskedBuildRef.current) gsap.set(maskedBuildRef.current, { opacity: 0 });
      if (fullLogoRef.current) gsap.set(fullLogoRef.current, { opacity: 1 });
      if (wordmarkWrapRef.current) gsap.set(wordmarkWrapRef.current, { opacity: 1, y: 0 });
      if (leftLineRef.current) gsap.set(leftLineRef.current, { opacity: 1, scaleX: 1 });
      if (rightLineRef.current) gsap.set(rightLineRef.current, { opacity: 1, scaleX: 1 });
      if (rootRef.current) {
        tl.to(rootRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.85,
          ease: 'power1.inOut',
        });
      }
      return () => {
        tl.kill();
        unlockScrollAndResetShell();
      };
    }

    if (appShell) {
      gsap.set(appShell, { opacity: 0, scale: 1.04, transformOrigin: 'center center' });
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

    const filaments = buildZoomFilaments(20260401);
    const strands = buildSpectrumStrands(20261226);
    const pathK2D = typeof Path2D !== 'undefined' ? new Path2D(PATH_K) : null;
    const pathN2D = typeof Path2D !== 'undefined' ? new Path2D(PATH_N) : null;

    const fx = {
      // Stage C: Zoom & Filament Dissolve (2.4-3.0s)
      filamentAlpha: 0,
      zoomScale: 1.1,
      focusX: 0, // 0 = mark center (745), 1 = K vertical bar center (183)
      stretchY: 0, // 0..1 stretches filaments past top/bottom
      // Stage D & E: Light Spectrum (3.0-4.6s)
      spectrumAlpha: 0,
      outwardProgress: 0, // 0..1 during Stage D
      exitProgress: 0, // 0..1 during Stage E (strands fly past edges)
      motionBlur: 0,
    };

    const getMarkSize = () => {
      const targetH = Math.min(height * 0.28, width * 0.7 * (830 / 1370));
      const markH = targetH;
      const markW = markH * (1370 / 830);
      return { markW, markH };
    };

    const renderFrame = () => {
      // Trail/motion-blur clear during Stage D/E, crisp clear otherwise
      if (fx.spectrumAlpha > 0.05 && fx.motionBlur > 0.05) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = `rgba(4, 12, 31, ${0.72 - fx.motionBlur * 0.15})`;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, width, height);
      }

      const cx = width / 2;
      const cy = height / 2;

      // Stage C: Vertical filaments inside K & N zooming 1.1x -> 8x into K's bar
      if (fx.filamentAlpha > 0.01) {
        const { markW } = getMarkSize();
        const scale = (markW / 1370) * fx.zoomScale;
        // SVG viewBox x goes 60..1430 (center = 745); K bar center = 183
        const svgFocusX = 745 + (183 - 745) * fx.focusX;
        const svgFocusY = 475;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.translate(cx - svgFocusX * scale, cy - svgFocusY * scale);
        ctx.scale(scale, scale);

        const useMask = fx.stretchY < 0.35 && pathK2D !== null && pathN2D !== null;

        // K filaments
        ctx.save();
        if (useMask && pathK2D) ctx.clip(pathK2D);
        for (let i = 0; i < filaments.length; i += 1) {
          const f = filaments[i];
          if (!f.isK) continue;
          const extra = fx.stretchY * 1400;
          ctx.globalAlpha = fx.filamentAlpha * f.alpha * 0.42;
          ctx.strokeStyle = f.color;
          ctx.lineWidth = f.width;
          ctx.beginPath();
          ctx.moveTo(f.svgX, f.svgYTop - extra);
          ctx.lineTo(f.svgX, f.svgYBot + extra);
          ctx.stroke();
        }
        ctx.restore();

        // N filaments (fade out slightly faster as camera zooms into K)
        const nFade = Math.max(0, 1 - fx.focusX * 1.1);
        if (nFade > 0.02) {
          ctx.save();
          if (useMask && pathN2D) ctx.clip(pathN2D);
          for (let i = 0; i < filaments.length; i += 1) {
            const f = filaments[i];
            if (f.isK) continue;
            ctx.globalAlpha = fx.filamentAlpha * f.alpha * nFade;
            ctx.strokeStyle = f.color;
            ctx.lineWidth = f.width;
            ctx.beginPath();
            ctx.moveTo(f.svgX, f.svgYTop);
            ctx.lineTo(f.svgX, f.svgYBot);
            ctx.stroke();
          }
          ctx.restore();
        }

        ctx.restore();
      }

      // Stage D & E: Additive Light Spectrum (220 strands, 3 depth layers, >=40% dark)
      if (fx.spectrumAlpha > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let i = 0; i < strands.length; i += 1) {
          const s = strands[i];
          const dir = s.baseNormX >= 0 ? 1 : -1;

          // Outward drift in Stage D, then accelerate past edges in Stage E
          const stageDOffset =
            s.baseNormX * width * (0.28 + fx.outwardProgress * 0.72 * s.speed);
          const stageEOffset =
            dir * fx.exitProgress * width * (0.75 + s.layer * 0.35) * s.speed;

          const x = cx + stageDOffset + stageEOffset;
          if (x < -80 || x > width + 80) continue;

          const exitFade = Math.max(0, 1 - fx.exitProgress * 0.85);
          const alpha = fx.spectrumAlpha * s.opacity * exitFade;
          if (alpha <= 0.01) continue;

          // Soft horizontal glow halo (no hard-edged barcode look)
          const haloW = s.width + s.glowRadius * 1.5;
          const grad = ctx.createLinearGradient(x - haloW / 2, 0, x + haloW / 2, 0);
          grad.addColorStop(0, 'rgba(4, 12, 31, 0)');
          grad.addColorStop(0.35, s.color);
          grad.addColorStop(0.5, s.color);
          grad.addColorStop(0.65, s.color);
          grad.addColorStop(1, 'rgba(4, 12, 31, 0)');

          ctx.globalAlpha = alpha * 0.12;
          ctx.fillStyle = grad;
          ctx.fillRect(x - haloW / 2, 0, haloW, height);

          // Luminous inner strand
          ctx.globalAlpha = alpha * 0.42;
          ctx.fillStyle = s.color;
          ctx.fillRect(x - s.width / 2, 0, s.width, height);
        }

        ctx.restore();
      }
    };

    const tick = () => {
      renderFrame();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Master 4.60s Timeline
    try {
      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;

      if (skipBtnRef.current) {
        tl.fromTo(
          skipBtnRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power1.out' },
          0.1,
        );
      }

      // A) 0.00-1.10s BUILD: K1, K2, K3, N1, N2, N3 (each 0.30s, staggered every 0.16s)
      const strokeAnim = (
        rectEl: SVGRectElement | null,
        fromAttr: Record<string, number>,
        toAttr: Record<string, number>,
        edgeEl: SVGLineElement | null,
        edgeFrom: Record<string, number>,
        edgeTo: Record<string, number>,
        startTime: number,
      ) => {
        if (rectEl) {
          tl.fromTo(
            rectEl,
            { attr: fromAttr },
            { attr: toAttr, duration: 0.3, ease: EASE_BUILD },
            startTime,
          );
        }
        if (edgeEl) {
          tl.fromTo(
            edgeEl,
            { opacity: 0.95, attr: edgeFrom },
            { opacity: 0.95, attr: edgeTo, duration: 0.3, ease: EASE_BUILD },
            startTime,
          ).to(edgeEl, { opacity: 0, duration: 0.08 }, startTime + 0.25);
        }
      };

      // K1 bar (bottom to top) @ 0.00s
      strokeAnim(
        revK1Ref.current,
        { y: 880, height: 0 },
        { y: 60, height: 820 },
        edgeK1Ref.current,
        { x1: 60, y1: 880, x2: 288, y2: 880 },
        { x1: 60, y1: 60, x2: 288, y2: 60 },
        0.0,
      );

      // K2 upper arm (from joint outward) @ 0.16s
      strokeAnim(
        revK2Ref.current,
        { width: 0 },
        { width: 780 },
        edgeK2Ref.current,
        { x1: 288, y1: 420, x2: 410, y2: 550 },
        { x1: 840, y1: 60, x2: 960, y2: 190 },
        0.16,
      );

      // K3 lower leg (from joint outward) @ 0.32s
      strokeAnim(
        revK3Ref.current,
        { width: 0 },
        { width: 780 },
        edgeK3Ref.current,
        { x1: 288, y1: 520, x2: 420, y2: 390 },
        { x1: 830, y1: 880, x2: 960, y2: 750 },
        0.32,
      );

      // N1 left (bottom to top) @ 0.48s
      strokeAnim(
        revN1Ref.current,
        { y: 720, height: 0 },
        { y: 150, height: 570 },
        edgeN1Ref.current,
        { x1: 650, y1: 720, x2: 885, y2: 720 },
        { x1: 650, y1: 150, x2: 885, y2: 150 },
        0.48,
      );

      // N2 diagonal (top to bottom) @ 0.64s
      strokeAnim(
        revN2Ref.current,
        { y: 150, height: 0 },
        { y: 150, height: 730 },
        edgeN2Ref.current,
        { x1: 849, y1: 150, x2: 1430, y2: 150 },
        { x1: 849, y1: 880, x2: 1430, y2: 880 },
        0.64,
      );

      // N3 right bar (bottom to top) @ 0.80s (ends at 1.10s)
      strokeAnim(
        revN3Ref.current,
        { y: 880, height: 0 },
        { y: 70, height: 810 },
        edgeN3Ref.current,
        { x1: 1220, y1: 880, x2: 1430, y2: 880 },
        { x1: 1220, y1: 70, x2: 1430, y2: 70 },
        0.8,
      );

      // Seamless switch to unclipped exact SVG paths at 1.08s (zero seams)
      if (fullLogoRef.current) {
        tl.to(fullLogoRef.current, { opacity: 1, duration: 0.06 }, 1.06);
      }
      if (maskedBuildRef.current) {
        tl.to(maskedBuildRef.current, { opacity: 0, duration: 0.06 }, 1.1);
      }

      // B) 1.10-2.40s HERO HOLD: scale 1.00->1.10, soft blue glow, diagonal sheen, KRAVE NET + tapered lines
      if (markWrapRef.current) {
        tl.fromTo(
          markWrapRef.current,
          { scale: 1.0 },
          { scale: 1.1, duration: 1.3, ease: 'power1.inOut' },
          1.1,
        );
      }
      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.65, ease: 'power2.out' },
          1.1,
        );
      }
      if (sheenRef.current) {
        tl.fromTo(
          sheenRef.current,
          { attr: { x: -320 }, opacity: 0.9 },
          { attr: { x: 1620 }, opacity: 0.9, duration: 0.85, ease: 'power2.inOut' },
          1.18,
        ).to(sheenRef.current, { opacity: 0, duration: 0.1 }, 2.03);
      }
      if (wordmarkWrapRef.current) {
        tl.fromTo(
          wordmarkWrapRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          1.15,
        );
      }
      if (leftLineRef.current) {
        tl.fromTo(
          leftLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power2.out' },
          1.22,
        );
      }
      if (rightLineRef.current) {
        tl.fromTo(
          rightLineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.55, ease: 'power2.out' },
          1.22,
        );
      }

      // C) 2.40-3.00s ZOOM AND DISSOLVE INTO FILAMENTS (camera zoom -> 8x into K bar)
      if (wordmarkWrapRef.current) {
        tl.to(wordmarkWrapRef.current, { opacity: 0, duration: 0.2, ease: 'power2.in' }, 2.4);
      }
      if (glowRef.current) {
        tl.to(glowRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' }, 2.42);
      }
      if (cameraRef.current) {
        // Pan & zoom DOM SVG to match canvas K-bar camera so cross-dissolve has zero jump
        tl.to(
          cameraRef.current,
          {
            scale: 7.2,
            xPercent: 40,
            duration: 0.58,
            ease: 'power3.in',
          },
          2.42,
        );
      }
      if (markWrapRef.current) {
        tl.to(markWrapRef.current, { opacity: 0, duration: 0.38, ease: 'power2.in' }, 2.48);
      }

      tl.to(fx, { filamentAlpha: 1, duration: 0.28, ease: 'power2.out' }, 2.44)
        .to(fx, { focusX: 1, duration: 0.52, ease: 'power3.in' }, 2.44)
        .to(fx, { zoomScale: 8.0, duration: 0.56, ease: 'power3.in' }, 2.44)
        .to(fx, { stretchY: 1, duration: 0.34, ease: 'power2.in' }, 2.66);

      // D) 3.00-4.10s LIGHT SPECTRUM (220 additive strands, 3 depth layers)
      tl.to(fx, { filamentAlpha: 0, duration: 0.16, ease: 'power1.out' }, 2.98)
        .to(fx, { spectrumAlpha: 1, duration: 0.18, ease: 'power2.out' }, 2.98)
        .to(fx, { motionBlur: 1, duration: 0.2, ease: 'power1.out' }, 3.0)
        .to(fx, { outwardProgress: 1, duration: 1.1, ease: 'power1.inOut' }, 3.0);

      // E) 4.10-4.60s EXIT: strands fly past edges + homepage fades in scale 1.04 -> 1.00
      tl.to(fx, { exitProgress: 1, duration: 0.48, ease: 'power2.in' }, 4.1)
        .to(fx, { spectrumAlpha: 0, duration: 0.32, ease: 'power2.in' }, 4.22);

      if (skipBtnRef.current) {
        tl.to(skipBtnRef.current, { opacity: 0, duration: 0.18 }, 4.08);
      }

      if (appShell) {
        tl.to(
          appShell,
          { opacity: 1, scale: 1.0, duration: 0.48, ease: 'power2.out' },
          4.1,
        );
      }

      if (rootRef.current) {
        tl.to(
          rootRef.current,
          { opacity: 0, duration: 0.45, ease: 'power2.inOut' },
          4.14,
        );
      }
    } catch {
      finishIntro();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      tlRef.current?.kill();
      unlockScrollAndResetShell();
    };
  }, [finishIntro, unlockScrollAndResetShell]);

  return (
    <div
      ref={rootRef}
      aria-label="KraveNet Cinematic Intro"
      style={{ backgroundColor: BG_COLOR }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Full-screen Canvas for Stage C Filaments & Stage D/E Additive Light Spectrum */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
      />

      {/* Stage A & B: Exact SVG Mark + Wordmark */}
      <div
        ref={cameraRef}
        className="relative z-10 flex flex-col items-center justify-center px-4"
      >
        <div
          ref={markWrapRef}
          className="relative flex items-center justify-center h-[28vh] w-auto max-w-[70vw]"
        >
          {/* Soft Blue Glow behind Mark */}
          <div
            ref={glowRef}
            style={{
              opacity: 0,
              background:
                'radial-gradient(ellipse at center, rgba(6,185,226,0.34) 0%, rgba(7,62,162,0.28) 45%, rgba(4,12,31,0) 75%)',
            }}
            className="pointer-events-none absolute -inset-12 blur-2xl"
          />

          <svg
            viewBox="60 60 1370 830"
            className="relative h-full w-auto max-w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="gk"
                gradientUnits="userSpaceOnUse"
                x1="78"
                y1="700"
                x2="884"
                y2="300"
              >
                <stop offset="0" stopColor="#073EA2" />
                <stop offset="0.5" stopColor="#0586C7" />
                <stop offset="1" stopColor="#06B9E2" />
              </linearGradient>
              <linearGradient id="gn" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#DDDEE0" />
                <stop offset="0.5" stopColor="#FAFAFA" />
                <stop offset="1" stopColor="#C6C7C9" />
              </linearGradient>

              <linearGradient id="sheen-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.55" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              {/* Full mark clip for Stage B glossy sheen */}
              <clipPath id="clip-full-mark">
                <path d={PATH_K} />
                <path d={PATH_N} />
              </clipPath>

              {/* Rule 2 Exact Clip Polygons */}
              <clipPath id="region-k1">
                <polygon points={CLIP_POLYGONS.k1} />
              </clipPath>
              <clipPath id="region-k2">
                <polygon points={CLIP_POLYGONS.k2} />
              </clipPath>
              <clipPath id="region-k3">
                <polygon points={CLIP_POLYGONS.k3} />
              </clipPath>
              <clipPath id="region-n1">
                <polygon points={CLIP_POLYGONS.n1} />
              </clipPath>
              <clipPath id="region-n2">
                <polygon points={CLIP_POLYGONS.n2} />
              </clipPath>
              <clipPath id="region-n3">
                <polygon points={CLIP_POLYGONS.n3} />
              </clipPath>

              {/* Directional Reveal Masks */}
              <clipPath id="reveal-k1">
                <rect ref={revK1Ref} x="60" y="880" width="228" height="0" />
              </clipPath>
              <clipPath id="reveal-k2">
                <rect
                  ref={revK2Ref}
                  x="275"
                  y="320"
                  width="0"
                  height="260"
                  transform="rotate(-43 320 440)"
                />
              </clipPath>
              <clipPath id="reveal-k3">
                <rect
                  ref={revK3Ref}
                  x="275"
                  y="360"
                  width="0"
                  height="280"
                  transform="rotate(46 320 450)"
                />
              </clipPath>
              <clipPath id="reveal-n1">
                <rect ref={revN1Ref} x="650" y="720" width="235" height="0" />
              </clipPath>
              <clipPath id="reveal-n2">
                <rect ref={revN2Ref} x="849" y="150" width="581" height="0" />
              </clipPath>
              <clipPath id="reveal-n3">
                <rect ref={revN3Ref} x="1220" y="880" width="210" height="0" />
              </clipPath>
            </defs>

            {/* Stage A: Masked Stroke-by-Stroke Build + Leading Edge Light */}
            <g ref={maskedBuildRef}>
              <g clipPath="url(#region-k1)">
                <g clipPath="url(#reveal-k1)">
                  <path fill="url(#gk)" d={PATH_K} />
                </g>
                <line
                  ref={edgeK1Ref}
                  stroke="#5FE3FF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>

              <g clipPath="url(#region-k2)">
                <g clipPath="url(#reveal-k2)">
                  <path fill="url(#gk)" d={PATH_K} />
                </g>
                <line
                  ref={edgeK2Ref}
                  stroke="#5FE3FF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>

              <g clipPath="url(#region-k3)">
                <g clipPath="url(#reveal-k3)">
                  <path fill="url(#gk)" d={PATH_K} />
                </g>
                <line
                  ref={edgeK3Ref}
                  stroke="#5FE3FF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>

              <g clipPath="url(#region-n1)">
                <g clipPath="url(#reveal-n1)">
                  <path fill="url(#gn)" d={PATH_N} />
                </g>
                <line
                  ref={edgeN1Ref}
                  stroke="#FFFFFF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>

              <g clipPath="url(#region-n2)">
                <g clipPath="url(#reveal-n2)">
                  <path fill="url(#gn)" d={PATH_N} />
                </g>
                <line
                  ref={edgeN2Ref}
                  stroke="#FFFFFF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>

              <g clipPath="url(#region-n3)">
                <g clipPath="url(#reveal-n3)">
                  <path fill="url(#gn)" d={PATH_N} />
                </g>
                <line
                  ref={edgeN3Ref}
                  stroke="#FFFFFF"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0"
                />
              </g>
            </g>

            {/* Stage B: Unclipped Pixel-Identical SVG + Diagonal Sheen */}
            <g ref={fullLogoRef} opacity="0">
              <path id="letter-k" fill="url(#gk)" d={PATH_K} />
              <path id="letter-n" fill="url(#gn)" d={PATH_N} />
              <g clipPath="url(#clip-full-mark)">
                <rect
                  ref={sheenRef}
                  x="-320"
                  y="0"
                  width="240"
                  height="1000"
                  fill="url(#sheen-grad)"
                  transform="rotate(24 700 450)"
                  opacity="0"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Stage B: KRAVE NET Wordmark (~90% mark width) + Tapered Lines (~130% total) */}
        <div
          ref={wordmarkWrapRef}
          style={{ opacity: 0 }}
          className="mt-4 flex w-[calc(28vh*1.65*1.3)] max-w-[91vw] items-center justify-center gap-3 sm:gap-4"
        >
          <div
            ref={leftLineRef}
            style={{
              opacity: 0,
              transformOrigin: 'right center',
              background:
                'linear-gradient(90deg, rgba(221,222,224,0) 0%, rgba(250,250,250,0.92) 100%)',
            }}
            className="h-[2px] flex-1 rounded-full"
          />
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 800,
              letterSpacing: '0.22em',
              transform: 'scaleX(1.15)',
              background:
                'linear-gradient(180deg, #FAFAFA 0%, #DDDEE0 52%, #C6C7C9 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
            className="shrink-0 px-2 text-center text-sm uppercase sm:text-xl md:text-2xl"
          >
            KRAVE NET
          </span>
          <div
            ref={rightLineRef}
            style={{
              opacity: 0,
              transformOrigin: 'left center',
              background:
                'linear-gradient(90deg, rgba(250,250,250,0.92) 0%, rgba(221,222,224,0) 100%)',
            }}
            className="h-[2px] flex-1 rounded-full"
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

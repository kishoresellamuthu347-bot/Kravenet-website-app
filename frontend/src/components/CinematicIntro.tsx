import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
}

interface IntroNode {
  x0: number;
  y0: number;
  z: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  phaseOffset: number;
  delay: number;
}

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

// Exact KN monogram strokes normalized in [-0.5, 0.5]
const KN_SEGMENTS: Segment[] = [
  // K vertical stem
  { x1: -0.44, y1: -0.36, x2: -0.44, y2: 0.36 },
  // K upper diagonal
  { x1: -0.44, y1: 0.02, x2: -0.06, y2: -0.36 },
  // K lower diagonal
  { x1: -0.32, y1: -0.1, x2: -0.04, y2: 0.36 },
  // N left vertical stem
  { x1: 0.08, y1: 0.36, x2: 0.08, y2: -0.36 },
  // N diagonal
  { x1: 0.08, y1: -0.36, x2: 0.44, y2: 0.36 },
  // N right vertical stem
  { x1: 0.44, y1: 0.36, x2: 0.44, y2: -0.36 },
];

const PALETTE = ['#38bdf8', '#3b82f6', '#8b5cf6', '#a855f7', '#c4b5fd'];
const BRAND_LETTERS_WHITE = ['K', 'r', 'a', 'v', 'e'];
const BRAND_LETTERS_GRADIENT = ['N', 'e', 't'];

function sampleKnTargets(count: number): Array<{ x: number; y: number }> {
  const points: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < count; i += 1) {
    const seg = KN_SEGMENTS[i % KN_SEGMENTS.length];
    const t = ((Math.floor(i / KN_SEGMENTS.length) + 0.5) / Math.ceil(count / KN_SEGMENTS.length));
    const clampedT = Math.max(0, Math.min(1, t));
    points.push({
      x: seg.x1 + (seg.x2 - seg.x1) * clampedT,
      y: seg.y1 + (seg.y2 - seg.y1) * clampedT,
    });
  }
  return points;
}

function buildNodes(count: number): IntroNode[] {
  const targets = sampleKnTargets(count);
  const nodes: IntroNode[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.42;
    const radius = 0.22 + ((i * 37) % 100) / 145; // 0.22..0.91 of half viewport
    nodes.push({
      x0: Math.cos(angle) * radius,
      y0: Math.sin(angle) * radius * 0.72,
      z: 0.3 + ((i * 19) % 70) / 100, // depth 0.3..1.0
      targetX: targets[i].x,
      targetY: targets[i].y,
      color: PALETTE[i % PALETTE.length],
      size: 1.8 + (i % 3) * 0.9,
      phaseOffset: (i % 7) * 0.65,
      delay: ((i * 13) % 100) / 220, // staggered reveal 0..0.45
    });
  }
  return nodes;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.documentElement.removeAttribute('data-intro-active');
    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    masterTlRef.current?.kill();
    if (rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  useEffect(() => {
    let rafId = 0;
    document.documentElement.setAttribute('data-intro-active', 'true');
    try {
      sessionStorage.setItem('kravenet_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reduced-motion path: gentle logo fade only
    if (prefersReduced) {
      const tl = gsap.timeline({ onComplete: finishIntro });
      masterTlRef.current = tl;
      if (canvasRef.current) canvasRef.current.style.display = 'none';
      if (logoWrapRef.current) {
        tl.fromTo(
          logoWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power1.out' },
        );
      }
      if (titleWrapRef.current) {
        tl.to(titleWrapRef.current, { opacity: 1, duration: 0.25 }, '<0.1');
      }
      if (rootRef.current) {
        tl.to(rootRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.25,
          ease: 'power1.inOut',
        });
      }
      return () => {
        tl.kill();
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      finishIntro();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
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

    const isMobile = width < 768;
    const nodes = buildNodes(isMobile ? 28 : 64);

    // Animation state driven by GSAP timeline
    const anim = {
      corePulse: 0.4,
      coreAlpha: 1,
      expand: 0,
      cameraZoom: 1,
      converge: 0,
      knTrace: 0,
      canvasAlpha: 1,
      motionTrail: 1,
    };

    const renderFrame = (timeMs: number) => {
      if (anim.canvasAlpha <= 0.01) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      // Motion blur trail during network expansion & rush; clean clear otherwise
      if (anim.motionTrail > 0.1) {
        ctx.fillStyle = `rgba(5, 6, 8, ${0.28 + (1 - anim.motionTrail) * 0.72})`;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      ctx.save();
      ctx.globalAlpha = anim.canvasAlpha;

      const cx = width / 2;
      const cy = height / 2;
      const halfMin = Math.min(width, height);
      const knScale = halfMin * (isMobile ? 0.24 : 0.21);

      // 1. Center core pulse (0.0-0.6s & fading as network expands)
      if (anim.coreAlpha > 0.01) {
        const coreRadius = 10 + anim.corePulse * 38;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius * 2.2);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * anim.coreAlpha})`);
        grad.addColorStop(0.25, `rgba(56, 189, 248, ${0.75 * anim.coreAlpha})`);
        grad.addColorStop(0.6, `rgba(139, 92, 246, ${0.28 * anim.coreAlpha})`);
        grad.addColorStop(1, 'rgba(5, 6, 8, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreRadius * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Crisp inner core dot
        ctx.fillStyle = `rgba(224, 242, 254, ${anim.coreAlpha})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.2 + anim.corePulse * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2 & 3. Compute projected node positions (3D expansion -> KN convergence)
      if (anim.expand > 0.005) {
        const projected = nodes.map((node) => {
          const localExpand = Math.max(
            0,
            Math.min(1, (anim.expand - node.delay * 0.5) / (1 - node.delay * 0.5)),
          );
          const easeOut = 1 - Math.pow(1 - localExpand, 3);

          // 3D depth push-in
          const depthScale = anim.cameraZoom * (0.65 + node.z * 0.65);
          const netX = cx + node.x0 * (width * 0.52) * easeOut * depthScale;
          const netY = cy + node.y0 * (height * 0.52) * easeOut * depthScale;

          // Target KN monogram coordinates
          const knX = cx + node.targetX * knScale;
          const knY = cy + node.targetY * knScale;

          // Curved rush trajectory when converging
          const c = anim.converge;
          const arcLift = Math.sin(c * Math.PI) * (node.z - 0.6) * 44;
          const x = netX + (knX - netX) * c + arcLift * 0.5;
          const y = netY + (knY - netY) * c - arcLift;

          return {
            x,
            y,
            alpha: easeOut * (0.55 + node.z * 0.45),
            node,
          };
        });

        // Energy beams from center during early expansion
        if (anim.converge < 0.65) {
          const beamFade = Math.max(0, 1 - anim.converge * 1.6);
          for (let i = 0; i < projected.length; i += 2) {
            const p = projected[i];
            if (p.alpha < 0.05) continue;
            const lineGrad = ctx.createLinearGradient(cx, cy, p.x, p.y);
            lineGrad.addColorStop(0, `rgba(56, 189, 248, ${0.32 * beamFade})`);
            lineGrad.addColorStop(1, `rgba(139, 92, 246, ${0.12 * beamFade})`);
            ctx.strokeStyle = lineGrad;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        // Mesh connections between nearby nodes
        const maxDist = isMobile ? 110 : 145;
        for (let i = 0; i < projected.length; i += 1) {
          const a = projected[i];
          if (a.alpha < 0.08) continue;
          for (let j = i + 1; j < projected.length; j += 1) {
            const b = projected[j];
            if (b.alpha < 0.08) continue;
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDist * maxDist) {
              const dist = Math.sqrt(distSq);
              const strength = (1 - dist / maxDist) * 0.42 * (1 - anim.converge * 0.55);
              if (strength > 0.02) {
                ctx.strokeStyle =
                  (i + j) % 2 === 0
                    ? `rgba(139, 92, 246, ${strength})`
                    : `rgba(59, 130, 246, ${strength})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }

        // Glowing KN monogram outline trace (Stage 3: 1.6-2.6s)
        if (anim.knTrace > 0.02) {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 16 * anim.knTrace;

          KN_SEGMENTS.forEach((seg, idx) => {
            const x1 = cx + seg.x1 * knScale;
            const y1 = cy + seg.y1 * knScale;
            const x2 = cx + seg.x2 * knScale;
            const y2 = cy + seg.y2 * knScale;
            const curX = x1 + (x2 - x1) * anim.knTrace;
            const curY = y1 + (y2 - y1) * anim.knTrace;

            ctx.strokeStyle = idx < 3 ? '#38bdf8' : '#c4b5fd';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(curX, curY);
            ctx.stroke();
          });
          ctx.restore();
        }

        // Draw nodes with subtle bloom
        const pulseWave = Math.sin(timeMs * 0.005) * 0.35 + 1;
        for (let i = 0; i < projected.length; i += 1) {
          const p = projected[i];
          if (p.alpha < 0.05) continue;
          const r = p.node.size * (0.7 + p.node.z * 0.45) * (1 - anim.converge * 0.25);

          ctx.fillStyle = p.node.color;
          ctx.globalAlpha = anim.canvasAlpha * p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * pulseWave * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const tick = (time: number) => {
      renderFrame(time);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Master 4.5-second GSAP Timeline
    try {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: finishIntro,
      });
      masterTlRef.current = tl;

      // Skip button fades in subtly at 0.25s
      if (skipBtnRef.current) {
        tl.fromTo(
          skipBtnRef.current,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.35 },
          0.25,
        );
      }

      // Stage 1 (0.0 - 0.6s): Glowing blue dot pulses in the center
      tl.to(
        anim,
        {
          corePulse: 1.15,
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
        0,
      );

      // Stage 2 (0.6 - 1.6s): Pulse sends out purple & blue lines, 3D depth + slow camera push-in
      tl.to(
        anim,
        {
          expand: 1,
          duration: 1.0,
          ease: 'power2.out',
        },
        0.6,
      )
        .to(
          anim,
          {
            cameraZoom: 1.24,
            duration: 1.0,
            ease: 'sine.inOut',
          },
          0.6,
        )
        .to(
          anim,
          {
            coreAlpha: 0.22,
            duration: 0.8,
          },
          0.8,
        );

      // Stage 3 (1.6 - 2.6s): Nodes rush to center & trace KN outline
      tl.to(
        anim,
        {
          converge: 1,
          duration: 0.95,
          ease: 'power3.inOut',
        },
        1.6,
      ).to(
        anim,
        {
          knTrace: 1,
          duration: 0.72,
          ease: 'power2.inOut',
        },
        1.85,
      );

      // Stage 4 (2.6 - 3.2s): Soft flash of light + real KN logo sharp in dark-navy tile + ring + sweep
      if (flashRef.current) {
        tl.fromTo(
          flashRef.current,
          { opacity: 0, scale: 0.65 },
          { opacity: 0.9, scale: 1.25, duration: 0.22, ease: 'power2.out' },
          2.6,
        ).to(
          flashRef.current,
          { opacity: 0, scale: 1.5, duration: 0.4, ease: 'power2.in' },
          2.82,
        );
      }

      tl.to(
        anim,
        {
          motionTrail: 0,
          canvasAlpha: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        2.62,
      );

      if (logoWrapRef.current) {
        tl.fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.78 },
          { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)' },
          2.68,
        );
      }

      if (ringRef.current) {
        tl.fromTo(
          ringRef.current,
          { opacity: 0, scale: 0.82 },
          { opacity: 0.9, scale: 1.12, duration: 0.4, ease: 'power2.out' },
          2.7,
        ).to(
          ringRef.current,
          { opacity: 0, scale: 1.28, duration: 0.35, ease: 'power2.in' },
          3.05,
        );
      }

      if (sweepRef.current) {
        tl.fromTo(
          sweepRef.current,
          { xPercent: -140, opacity: 0.85 },
          { xPercent: 180, opacity: 0, duration: 0.52, ease: 'power2.inOut' },
          2.76,
        );
      }

      // Stage 5 (3.2 - 3.9s): "KraveNet" rises letter by letter + tagline fades in
      const letterEls = titleWrapRef.current?.querySelectorAll<HTMLElement>('[data-letter]');
      if (titleWrapRef.current) {
        tl.set(titleWrapRef.current, { opacity: 1 }, 3.2);
      }
      if (letterEls && letterEls.length > 0) {
        tl.fromTo(
          letterEls,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.042,
            ease: 'power3.out',
          },
          3.2,
        );
      }

      if (taglineRef.current) {
        tl.fromTo(
          taglineRef.current,
          { opacity: 0, y: 10, letterSpacing: '0.42em' },
          {
            opacity: 1,
            y: 0,
            letterSpacing: '0.28em',
            duration: 0.42,
            ease: 'power2.out',
          },
          3.48,
        );
      }

      // Stage 6 (3.9 - 4.5s): Smooth glide to exact homepage hero positions + overlay fade
      tl.call(
        () => {
          const heroLogo = document.querySelector<HTMLElement>('[data-intro-logo]');
          const heroTitle = document.querySelector<HTMLElement>('[data-intro-title]');
          const heroTagline = document.querySelector<HTMLElement>('[data-intro-tagline]');

          const glideToTarget = (
            sourceEl: HTMLElement | null,
            targetEl: HTMLElement | null,
          ) => {
            if (!sourceEl || !targetEl) return;
            const sRect = sourceEl.getBoundingClientRect();
            const tRect = targetEl.getBoundingClientRect();
            if (sRect.width === 0 || tRect.width === 0) return;

            const dx =
              tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
            const dy =
              tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
            const scale = tRect.width / sRect.width;

            gsap.to(sourceEl, {
              x: dx,
              y: dy,
              scale,
              duration: 0.56,
              ease: 'power3.inOut',
            });
          };

          glideToTarget(logoWrapRef.current, heroLogo);
          glideToTarget(titleWrapRef.current, heroTitle);
          glideToTarget(taglineRef.current, heroTagline);
        },
        [],
        3.9,
      );

      if (backdropRef.current) {
        tl.to(
          backdropRef.current,
          { opacity: 0, duration: 0.55, ease: 'power2.inOut' },
          3.95,
        );
      }

      if (skipBtnRef.current) {
        tl.to(skipBtnRef.current, { opacity: 0, duration: 0.25 }, 3.9);
      }

      if (rootRef.current) {
        tl.to(
          rootRef.current,
          { opacity: 0, duration: 0.14, ease: 'none' },
          4.38,
        );
      }
    } catch {
      finishIntro();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      masterTlRef.current?.kill();
      document.documentElement.removeAttribute('data-intro-active');
    };
  }, [finishIntro]);

  return (
    <div
      ref={rootRef}
      aria-label="KraveNet Cinematic Intro"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Solid obsidian backdrop that fades out into the homepage video */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#050608]"
      />

      {/* 60fps HTML5 Network Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
      />

      {/* Soft Radial Flash at 2.6s */}
      <div
        ref={flashRef}
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(196,181,253,0.28) 38%, rgba(56,189,248,0.12) 65%, transparent 80%)',
        }}
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-2xl sm:h-96 sm:w-96"
      />

      {/* Center Stage: Logo + Brand Title + Tagline */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* Official KN Logo inside exact dark-navy tile */}
        <div
          ref={logoWrapRef}
          style={{ opacity: 0 }}
          className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
        >
          {/* Glowing Ring */}
          <div
            ref={ringRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute -inset-2 rounded-3xl border border-[#38bdf8]/60 shadow-[0_0_32px_rgba(56,189,248,0.45)]"
          />

          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-[#050d21] shadow-2xl shadow-blue-500/20">
            <img
              src="/images/kravenet-logo.jpg"
              alt="KraveNet Official Logo"
              className="h-full w-full object-contain"
            />
            {/* Single Light Sweep */}
            <div
              ref={sweepRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-y-0 w-12 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />
          </div>
        </div>

        {/* KraveNet Letter-by-Letter Reveal */}
        <div
          ref={titleWrapRef}
          style={{ opacity: 0 }}
          className="mt-5 flex items-baseline justify-center font-brand text-5xl font-extrabold leading-none tracking-tight sm:text-7xl md:text-8xl lg:text-[6.25rem]"
        >
          {BRAND_LETTERS_WHITE.map((char, idx) => (
            <span key={`w-${idx}`} data-letter className="inline-block text-white">
              {char}
            </span>
          ))}
          {BRAND_LETTERS_GRADIENT.map((char, idx) => (
            <span
              key={`g-${idx}`}
              data-letter
              className="gradient-text inline-block"
            >
              {char}
            </span>
          ))}
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          style={{ opacity: 0 }}
          className="mt-5 font-display text-lg font-medium tracking-[0.28em] text-zinc-300 uppercase sm:text-2xl"
        >
          Innovate · Develop · Transform
        </p>
      </div>

      {/* Skip Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkip}
        style={{ opacity: 0 }}
        className="fixed right-5 top-5 z-20 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 font-sans text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-white/35 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]/50"
      >
        Skip
      </button>
    </div>
  );
}

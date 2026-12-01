"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { heroContent, type HeroContent } from "@/lib/home";
import { animationDelay as delay, introTimings as t } from "@/lib/intro";
import { cn } from "@/lib/utils/cn";

/*
 * Full-screen hero in four depth layers:
 *   1. landscape (photo, or deep forest gradient) — scroll + pointer parallax
 *   2. drifting mist — moves against the landscape
 *   3. 3D gold motes (three.js) — client-only, skipped for reduced motion
 *   4. content — fades and drifts away on scroll
 *
 * Intro reveals are CSS animations (globals.css), so the text is in the HTML and
 * animates before JavaScript loads. Scroll/pointer effects use motion values,
 * which update styles without re-rendering React.
 */

const HeroParticles = dynamic(() => import("./hero-particles"), { ssr: false });

type HeroSectionProps = {
  content?: HeroContent;
};

export function HeroSection({ content = heroContent }: HeroSectionProps) {
  const { id, eyebrow, headline, emphasis, description, primaryCta, secondaryCta, scrollCue, image, video } =
    content;

  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInView(sectionRef);

  // Scroll: the landscape sinks and grows, the content lifts away and fades.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.25]);
  const mistY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Pointer: landscape and mist drift in opposite directions for depth.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 40, damping: 20 });
  const bgShiftX = useTransform(smoothX, (v) => v * -18);
  const bgShiftY = useTransform(smoothY, (v) => v * -12);
  const mistShiftX = useTransform(smoothX, (v) => v * 30);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  };

  // False on the server and during hydration, true right after (unless reduced motion).
  const animate = !reduceMotion;

  return (
    <section
      id={id}
      ref={sectionRef}
      onPointerMove={onPointerMove}
      // At least one screen tall, and grows when the content needs more (short phones).
      className="grain relative flex min-h-svh w-full flex-col overflow-hidden bg-ink text-ivory"
    >
      {/* Layer 1 — background media: video > photo > forest gradient.
          The video is added after hydration and skipped for reduced motion,
          where its poster (or the photo/gradient) shows instead. */}
      <motion.div style={animate ? { y: bgY, scale: bgScale } : undefined} className="absolute inset-0">
        <motion.div style={animate ? { x: bgShiftX, y: bgShiftY } : undefined} className="absolute inset-[-3%]">
          <div className="absolute inset-0 animate-hero-image" style={delay(t.heroImage)}>
            {video && animate ? (
              <video
                aria-hidden="true"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={video.poster}
                className="absolute inset-0 size-full object-cover"
              >
                <source src={video.src} type={video.type ?? "video/mp4"} />
              </video>
            ) : image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="106vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
            ) : video?.poster ? (
              // eslint-disable-next-line @next/next/no-img-element -- poster is a plain still frame
              <img src={video.poster} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              <div aria-hidden="true" className="absolute inset-0 bg-forest-deep" />
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 2 — drifting mist */}
      <motion.div
        aria-hidden="true"
        style={animate ? { y: mistY, x: mistShiftX } : undefined}
        className="pointer-events-none absolute inset-0"
      >
        <div className="mist-layer absolute inset-x-[-20%] bottom-[-10%] h-[60%] animate-mist opacity-70" />
        <div className="mist-layer absolute inset-x-[-20%] bottom-[10%] h-[40%] animate-mist-slow opacity-40" />
      </motion.div>

      {/* Layer 3 — 3D gold motes */}
      {animate && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 animate-fade-in" style={delay(t.particles, 2)}>
          <HeroParticles active={inView} />
        </div>
      )}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-veil" />

      {/* Layer 4 — content. Top padding clears the header; bottom padding clears the
          booking card, which overlaps the hero by 96px (mobile) / 80px (md+), plus a gap.
          Phones in landscape get tighter spacing so the calls to action stay on the first screen. */}
      <motion.div
        style={animate ? { y: contentY, opacity: contentOpacity } : undefined}
        className="relative z-10 flex flex-1 flex-col"
      >
        <div className="flex flex-1 flex-col justify-end pb-32 pt-24 md:justify-center md:pb-28 md:pt-28 phone-landscape:pb-24 phone-landscape:pt-20">
          <ResponsivePageContainer>
            <div className="flex flex-col">
              {/* The eyebrow wraps on phones, so its lines are balanced. */}
              <p className="eyebrow text-balance text-gold animate-rise" style={delay(t.eyebrow)}>
                {eyebrow}
              </p>

              <h1 className="mt-4 max-w-5xl text-display-hero sm:mt-5 md:mt-6 phone-landscape:mt-4">
                {headline.map((word, index) => (
                  <span key={`${word}-${index}`}>
                    {/* Clip each word so it rises out of an invisible line. Real spaces
                        between words keep the heading readable for search engines. */}
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <span
                        className={cn("inline-block animate-word-rise", emphasis.includes(word) && "italic text-sage")}
                        style={delay(t.headline + index * t.wordStagger)}
                      >
                        {word}
                      </span>
                    </span>{" "}
                  </span>
                ))}
              </h1>

              <p
                className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ivory/80 animate-rise sm:mt-5 sm:text-base md:mt-6 md:text-lg phone-landscape:mt-4 phone-landscape:max-w-2xl phone-landscape:text-base"
                style={delay(t.description)}
              >
                {description}
              </p>

              <div
                className="mt-6 flex flex-col gap-3 animate-rise sm:mt-7 sm:flex-row sm:gap-4 md:mt-8 phone-landscape:mt-5"
                style={delay(t.actions)}
              >
                <Button href={primaryCta.href} variant="gold" size="lg" className="phone-landscape:h-12">
                  {primaryCta.label}
                </Button>
                <Button href={secondaryCta.href} variant="outline-light" size="lg" className="phone-landscape:h-12">
                  {secondaryCta.label}
                </Button>
              </div>
            </div>
          </ResponsivePageContainer>
        </div>
      </motion.div>

      {/* Scroll cue (tablet and up, not on phones in landscape: too short for it).
          Sits above the overlapping booking card. */}
      <a
        href={scrollCue.href}
        aria-label={scrollCue.label}
        className="absolute bottom-28 right-6 z-10 hidden flex-col items-center gap-3 text-ivory/70 transition-colors duration-500 animate-fade-in hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:right-14 md:flex phone-landscape:hidden"
        style={delay(t.scrollCue)}
      >
        <span className="eyebrow text-3xs [writing-mode:vertical-rl]">{scrollCue.label}</span>
        <span aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="size-3.5">
          <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}

/** True while the element is at least partly on screen. */
function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

import { useRef } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export interface HeroCharacterOverlapProps {
  /** Short iconic title placed BEHIND the foreground character (e.g., "SOLITUDE" or a name) */
  title: string;
  /** Secondary short line or year shown in quiet Layer 3 metadata (optional) */
  indexLabel?: string;
  roleLabel?: string;
  /** Transparent PNG/WebP cutout of the main character / foreground subject */
  characterCutoutSrc: string;
  characterAlt: string;
  /** Optional uncut background plate matching character geometry */
  backgroundPlateSrc?: string;
  /** Palette tokens (defaults to Warm Editorial) */
  backgroundColor?: string;
  typographyColor?: string;
  inkColor?: string;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroCharacterOverlap({
  title,
  indexLabel = "EDITION 01",
  roleLabel,
  characterCutoutSrc,
  characterAlt,
  backgroundPlateSrc,
  backgroundColor = "#E2E1D9",
  typographyColor = "#211A14",
  inkColor = "#4C443A",
}: HeroCharacterOverlapProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Single scroll progress drives BOTH typography and foreground character as one coordinated camera shot
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Differential parallax speeds establish real foreground/midground/background depth
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const typeY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const typeScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const characterY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const characterScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  // Group characters by word so multi-word titles wrap cleanly at word boundaries on mobile
  const words = title.split(" ");
  let globalIndex = 0;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        style={{ backgroundColor, color: inkColor }}
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-x-clip pb-[env(safe-area-inset-bottom)]"
      >
        {/* LAYER 0 (z-0): Atmospheric background plate (never put main title behind this!) */}
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { y: bgY }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          {backgroundPlateSrc ? (
            <img
              src={backgroundPlateSrc}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(60% 55% at 50% 35%, rgba(255,255,255,0.28), transparent 72%)",
              }}
            />
          )}
          {/* Subtle tonal grain layer derived from surface mood */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(33,26,20,0.85) 0.65px, transparent 0.65px)",
              backgroundSize: "4px 4px",
            }}
          />
        </motion.div>

        {/* LAYER 1 (z-10): MASSIVE DISPLAY TYPOGRAPHY positioned BEHIND the main character */}
        <motion.div
          style={reduced ? undefined : { y: typeY, scale: typeScale }}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center px-3 md:top-1/2 md:-translate-y-[58%] md:px-6"
        >
          <h1
            aria-label={title}
            style={{
              color: typographyColor,
              fontFamily: '"PP Editorial New", "Instrument Serif", Georgia, serif',
              fontSize: "clamp(3.6rem, 16.8vw, 18.5rem)",
              lineHeight: 0.84,
              letterSpacing: "-0.045em",
            }}
            className="w-full select-none text-center font-normal"
          >
            <span aria-hidden="true">
              {words.map((word, wIdx) => (
                <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
                  {Array.from(word).map((char, cIdx) => {
                    const idx = globalIndex++;
                    return (
                      <span
                        key={`${char}-${cIdx}`}
                        className="inline-block overflow-hidden py-[0.08em] -my-[0.08em] align-top"
                      >
                        <motion.span
                          className="inline-block"
                          initial={reduced ? false : { y: "106%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: reduced ? 0 : 0.78,
                            delay: reduced ? 0 : 0.08 + idx * 0.038,
                            ease: EXPO_OUT,
                          }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    );
                  })}
                  {wIdx < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h1>
        </motion.div>

        {/* LAYER 2 (z-20): MAIN CHARACTER cutout visibly overlapping the massive typography */}
        <motion.div
          style={reduced ? undefined : { y: characterY, scale: characterScale }}
          initial={reduced ? false : { y: 20, opacity: 0.92 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EXPO_OUT }}
          className="pointer-events-none relative z-20 mx-auto flex h-[78svh] w-full max-w-5xl items-end justify-center md:h-[92svh]"
        >
          <img
            src={characterCutoutSrc}
            alt={characterAlt}
            loading="eager"
            decoding="async"
            className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(33,26,20,0.16)]"
          />
        </motion.div>

        {/* LAYER 3 (z-30): Minimal editorial index metadata — zero generic buttons or cards */}
        {(indexLabel || roleLabel) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs uppercase tracking-[0.12em]">
            <span>{indexLabel}</span>
            {roleLabel && <span className="text-right">{roleLabel}</span>}
          </div>
        )}
      </section>
    </MotionConfig>
  );
}

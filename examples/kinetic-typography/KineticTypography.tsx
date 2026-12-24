import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function ClippedLineReveal({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div className={className}>
      {lines.map((line, index) => (
        <div key={`${line}-${index}`} className="overflow-hidden py-[0.08em] -my-[0.08em]">
          <motion.div
            initial={reduced ? false : { y: "105%", opacity: 0.9 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduced ? 0 : 0.65,
              delay: reduced ? 0 : index * 0.07,
              ease: EXPO_OUT,
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export function StaggeredCharacterReveal({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const reduced = useReducedMotion();
  // Group characters by word so wrapping happens cleanly at word boundaries (never mid-word)
  const words = text.split(" ");
  let globalIndex = 0;

  return (
    <Tag aria-label={text} className={className}>
      <span aria-hidden="true">
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const idx = globalIndex++;
              return (
                <span
                  key={`${char}-${cIdx}`}
                  className="inline-block overflow-hidden align-top py-[0.06em] -my-[0.06em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={reduced ? false : { y: "105%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: reduced ? 0 : 0.55,
                      delay: reduced ? 0 : idx * 0.03,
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
    </Tag>
  );
}

export function ScrollParallaxWord({
  text,
  direction = 1,
  className = "",
}: {
  text: string;
  direction?: 1 | -1;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [`${direction * -6}%`, `${direction * 6}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.03]);

  return (
    <div ref={containerRef} className="overflow-x-clip py-6">
      <motion.div
        style={reduced ? undefined : { x, scale }}
        className={`whitespace-nowrap select-none ${className}`}
      >
        {text}
      </motion.div>
    </div>
  );
}

export function VariableWeightHeading({
  text,
  minWeight = 300,
  maxWeight = 760,
  className = "",
}: {
  text: string;
  minWeight?: number;
  maxWeight?: number;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 25%"],
  });

  const variation = useTransform(
    scrollYProgress,
    [0, 1],
    [`"wght" ${minWeight}`, `"wght" ${maxWeight}`]
  );

  return (
    <motion.h2
      ref={ref}
      style={reduced ? undefined : { fontVariationSettings: variation }}
      className={className}
    >
      {text}
    </motion.h2>
  );
}

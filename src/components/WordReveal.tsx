"use client";

import { motion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** A heading whose words rise out of a mask in sequence; a closing full stop is set in the accent. */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");

  return (
    <motion.h2
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ show: { transition: { staggerChildren: 0.07 } } }}
    >
      {words.map((word, i) => {
        const endsWithStop = i === words.length - 1 && word.endsWith(".");
        return (
          <span key={i} aria-hidden>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 1, ease } } }}
              >
                {endsWithStop ? word.slice(0, -1) : word}
                {endsWithStop && <span className="text-accent">.</span>}
              </motion.span>
            </span>{" "}
          </span>
        );
      })}
    </motion.h2>
  );
}

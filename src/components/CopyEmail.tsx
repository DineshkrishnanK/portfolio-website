"use client";

import { Check, Copy, Warning } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type State = "idle" | "copied" | "error";

const messages: Record<Exclude<State, "idle">, string> = {
  copied: "Email copied",
  error: "Couldn't copy. Select the address instead.",
};

/** Copies the email address and confirms with a small bubble that floats up from the button. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="relative">
      <AnimatePresence>
        {state !== "idle" && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-bg"
          >
            {messages[state]}
          </motion.span>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${email}`}
        className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 px-5 text-[15px] font-medium text-ink backdrop-blur transition-[background-color,transform] duration-300 hover:bg-elevated active:scale-[0.98]"
      >
        <span className="relative grid size-5 place-items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 520, damping: 30 }}
              className="grid place-items-center"
            >
              {state === "copied" ? (
                <Check weight="bold" className="size-[18px] text-accent" />
              ) : state === "error" ? (
                <Warning className="size-[18px]" />
              ) : (
                <Copy className="size-[18px]" />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
        {email}
      </button>
    </div>
  );
}

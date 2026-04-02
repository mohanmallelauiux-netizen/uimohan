"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { easeOutExpo } from "@/lib/motion";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const ms = reduce ? 400 : 2800;
    const t = window.setTimeout(() => setVisible(false), ms);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[var(--background)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.25 : 0.85, ease: easeOutExpo }}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(56,189,248,0.12),transparent_65%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,rgba(56,189,248,0.08),transparent_65%)]"
          />
          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              className="h-px w-40 bg-linear-to-r from-transparent via-foreground/45 to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: reduce ? 0.2 : 1.25, ease: easeOutExpo }}
            />
            <motion.p
              className="text-[13px] font-medium tracking-[0.42em] text-foreground/75"
              initial={{ opacity: 0, y: 14, letterSpacing: "0.32em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.42em" }}
              transition={{
                delay: reduce ? 0 : 0.15,
                duration: reduce ? 0.15 : 0.85,
                ease: easeOutExpo,
              }}
            >
              MOHAN REDDY MALLELA
            </motion.p>
            <motion.div
              className="h-px w-20 bg-linear-to-r from-transparent via-foreground/28 to-transparent"
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: reduce ? 0 : 0.55, duration: 0.65, ease: easeOutExpo }}
            />
            {!reduce && (
              <motion.p
                className="absolute -bottom-16 text-[10px] font-medium uppercase tracking-[0.55em] text-foreground/35"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.6 }}
              >
                Portfolio
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

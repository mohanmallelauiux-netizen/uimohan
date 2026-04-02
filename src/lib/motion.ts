/** Apple-style easing: fast out, long settle */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const easeInOutCinematic = [0.65, 0, 0.35, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.11, delayChildren: 0.18 },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 44 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: easeOutExpo },
  },
};

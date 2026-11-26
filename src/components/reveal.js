export const reveal = (reduce) => ({
  initial: reduce ? { opacity: 1 } : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] },
});

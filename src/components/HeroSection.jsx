import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <motion.div
          className="hero-status-row"
          initial={reduce ? {} : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
        >
          <span className="availability-pill">
            <span className="availability-dot" />
            Terbuka untuk peluang baru
          </span>
          <span className="hero-location">
            <MapPin size={14} /> Indonesia
          </span>
        </motion.div>
        <motion.h1
          className="hero-title"
          aria-label="M. Sururun Amin"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: reduce ? 0 : 0.045,
                delayChildren: reduce ? 0 : 0.12,
              },
            },
          }}
        >
          <span
            className="hero-name-line hero-name-outline"
            aria-hidden="true"
          >
            {"M. SURURUN".split("").map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : "105%" },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{
                  duration: reduce ? 0 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {letter === " " ? "\u00a0" : letter}
              </motion.span>
            ))}
          </span>
          <span
            className="hero-name-line hero-name-solid"
            aria-hidden="true"
          >
            {"AMIN".split("").map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : "105%" },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{
                  duration: reduce ? 0 : 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.h1>
        <motion.div
          className="hero-bottom"
          initial={reduce ? {} : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduce ? 0 : 0.65,
            duration: reduce ? 0 : 0.65,
          }}
        >
          <p className="hero-subtitle">
            Web Developer | Fulstack Web Developer | Lulusan Informatika
          </p>
          <div className="hero-actions">
            <a href="#projects" className="hero-primary">
              Lihat Proyek <ArrowDown size={15} />
            </a>
            <a href="/CV-M-Sururun-Amin.docx" download className="hero-secondary">
              Unduh CV <Download size={15} />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-monogram"
          initial={reduce ? {} : { opacity: 0, scale: 0.8, rotate: -18 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            delay: reduce ? 0 : 0.7,
            duration: reduce ? 0 : 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden="true"
        >
          <span className="monogram-ring" />
          <span className="monogram-text">SA</span>
          <span className="monogram-caption">
            KARYA
            <br />
            DENGAN TUJUAN
          </span>
        </motion.div>
        <div className="hero-scroll-cue">
          <span />
          Gulir untuk menjelajah
        </div>
      </div>
    </section>
  );
}

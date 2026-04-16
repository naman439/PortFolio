import { motion } from "framer-motion";
import styles from "./Hero.module.css";

const TECH_STACK = ["C++", "Node.js", "React", "Next.js", "PostgreSQL", "Redis", "System Design"];

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Animated blobs */}
      <div className={styles.blob1} aria-hidden />
      <div className={styles.blob2} aria-hidden />
      <div className={styles.blob3} aria-hidden />

      <div className={styles.inner}>
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className={styles.badge}>
            <span className={styles.dot} />
            Open to full-time roles
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className={styles.name}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Naman Arya
        </motion.h1>

        {/* Role */}
        <motion.p
          className={styles.role}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          Software Engineer&nbsp;·&nbsp;
          <span className={styles.roleAccent}>DSA</span>&nbsp;·&nbsp;
          <span className={styles.roleAccent}>System Design</span>
        </motion.p>

        {/* Description */}
        <motion.p
          className={styles.desc}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
        >
          I design and build scalable backend systems, craft efficient algorithms,
          and architect distributed solutions. Focused on writing production-ready
          code that handles real-world load.
        </motion.p>

        {/* Tech badges */}
        <motion.div
          className={styles.techRow}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.32 }}
        >
          {TECH_STACK.map((t) => (
            <span key={t} className={styles.techBadge}>{t}</span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.4 }}
        >
          <a href="#projects" className={styles.btnPrimary}>
            View Projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="/resume2.pdf" target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
            Resume
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className={styles.scrollHint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <span className={styles.scrollBar} />
          scroll to explore
        </motion.div>
      </div>
    </section>
  );
}

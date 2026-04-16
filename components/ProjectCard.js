import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./ProjectCard.module.css";

const GRADIENTS = {
  aspira:   "linear-gradient(135deg, #0d1a3a 0%, #0f2252 50%, #1a1040 100%)",
  flipkart: "linear-gradient(135deg, #0d1f1a 0%, #0e2a20 50%, #0d1f1a 100%)",
  default:  "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
};

const ICONS = {
  aspira:   "🤖",
  flipkart: "🛒",
  default:  "💻",
};

export default function ProjectCard({
  title,
  description,
  stack = [],
  liveLink,
  githubLink,
  slug,
  featured = false,
  colorKey = "default",
}) {
  const gradient = GRADIENTS[colorKey] || GRADIENTS.default;
  const icon     = ICONS[colorKey]     || ICONS.default;

  return (
    <motion.div
      className={`${styles.card} ${featured ? styles.featured : ""}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {/* ── Image / Placeholder ── */}
      <div className={styles.imageWrap}>
        <div
          className={styles.imagePlaceholder}
          style={{ background: gradient }}
        >
          <span className={styles.placeholderIcon}>{icon}</span>
        </div>

        {/* Hover overlay */}
        <div className={styles.imageOverlay}>
          <span className={styles.overlayText}>
            View Details
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>

        {featured && (
          <span className={styles.featuredBadge}>★ Featured</span>
        )}
      </div>

      {/* ── Body ── */}
      <div className={styles.body}>
        <div className={styles.headerRow}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.statusBadge}>
            <span className={styles.statusDot} />
            Live
          </span>
        </div>

        <p className={styles.description}>{description}</p>

        {stack.length > 0 && (
          <div className={styles.stack}>
            {stack.map((s) => (
              <span key={s} className={styles.stackItem}>{s}</span>
            ))}
          </div>
        )}

        <div className={styles.actions}>
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnLive}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
              Live
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnCode}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
              Code
            </a>
          )}
          {slug && (
            <Link href={`/projects/${slug}`} className={styles.btnDetail}>
              Details
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

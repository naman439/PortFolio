import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "Problem Solving", id: "problem-solving" },
  { label: "Projects",        id: "projects" },
  { label: "System Design",   id: "system-design" },
  { label: "Skills",          id: "skills" },
  { label: "Contact",         id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [activeId, setActiveId]   = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection observer to highlight active section
  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.inner}>
        {/* Logo */}
        <a href="#hero" className={styles.logo}>
          <span className={styles.logoAccent}>{"{ "}</span>
          na
          <span className={styles.logoAccent}>{" }"}</span>
        </a>

        {/* Nav links */}
        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`${styles.link} ${activeId === id ? styles.linkActive : ""}`}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeBtn}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
            >
              Resume
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}

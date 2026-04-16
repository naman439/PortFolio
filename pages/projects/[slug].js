import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import styles from "../../styles/ProjectDetail.module.css";

import { PROJECTS } from "../../data/projects";

export default function ProjectDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const project = PROJECTS.find(p => p.slug === slug);

  if (!project && slug) {
    return <div className={styles.page}><div className="container">Project not found</div></div>;
  }

  if (!project) return null;

  return (
    <div className={styles.page}>
      <Head>
        <title>{project.title} | Naman Arya</title>
      </Head>
      <Navbar />

      <motion.div 
        className="container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <header className={styles.header}>
          <Link href="/" className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </Link>
          
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.text} style={{ fontSize: '1.2rem', maxWidth: '800px' }}>
            {project.tagline}
          </p>

          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Role</span>
              <span className={styles.metaValue}>{project.role}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Duration</span>
              <span className={styles.metaValue}>{project.duration}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Status</span>
              <span className={styles.metaValue} style={{ color: 'var(--green)' }}>Live</span>
            </div>
          </div>
        </header>

        <div className={styles.contentGrid}>
          <main className={styles.article}>
            {/* Problem */}
            <section>
              <h2 className={styles.sectionTitle}>Problem Statement</h2>
              <p className={styles.text}>{project.problem}</p>
            </section>

            {/* Architecture */}
            <section>
              <h2 className={styles.sectionTitle}>System Architecture</h2>
              <p className={styles.text}>{project.architecture}</p>
            </section>

            {/* Key Metrics */}
            <section>
              <h2 className={styles.sectionTitle}>Key Metrics</h2>
              <div className={styles.metricsGrid}>
                {project.metrics.map(m => (
                  <div key={m.label} className={styles.metricCard}>
                    <div className={styles.metricValue}>{m.value}</div>
                    <div className={styles.metricLabel}>{m.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Challenges */}
            <section>
              <h2 className={styles.sectionTitle}>Challenges & Solutions</h2>
              <p className={styles.text}>{project.challenges}</p>
            </section>
          </main>

          <aside className={styles.sidebar}>
            <div>
              <h3 className={styles.sidebarTitle}>Tech Stack</h3>
              <div className={styles.stackList}>
                {project.stack.map(s => (
                  <span key={s} className={styles.stackBadge}>{s}</span>
                ))}
              </div>
            </div>

            <div className={styles.ctaBox}>
              <h3 className={styles.ctaTitle}>Project Links</h3>
              <div className={styles.ctaBtns}>
                {project.liveLink && (
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.githubLink}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    View Live Site ↗
                  </a>
                )}
                {project.githubLink && (
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.githubLink}
                    style={{ width: '100%', justifyContent: 'center', background: 'transparent' }}
                  >
                    View Source Code
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}

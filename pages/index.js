import Head from "next/head";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import ProjectCard from "../components/ProjectCard";

import s from "../styles/sections.module.css";

/* ── Animation helper ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

function Section({ id, children, delay = 0 }) {
  return (
    <motion.div
      id={id}
      className={s.section}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeUp}
    >
      {children}
    </motion.div>
  );
}

/* ── Data ─────────────────────────────────────────────────── */
const PROBLEM_SOLVING_CARDS = [
  {
    icon: "⚡",
    value: "1850+",
    label: "LeetCode Rating",
    tags: ["Top 10%", "Knight"],
  },
  {
    icon: "🧩",
    value: "300+",
    label: "Problems Solved",
    tags: ["Hard: 50+", "Med: 150+"],
  },
  {
    icon: "🧠",
    value: "DSA Focus",
    label: "Core Competency",
    tags: ["DP", "Graphs", "Trees", "System Design"],
  },
];

import { PROJECTS } from "../data/projects";

const SKILLS = [
  {
    group: "Languages",
    items: ["C++", "JavaScript (ES6+)", "Python", "Go", "SQL"],
  },
  {
    group: "Backend & Cloud",
    items: ["Node.js", "Express", "REST/GraphQL", "AWS", "Docker"],
  },
  {
    group: "System Design",
    items: ["Microservices", "Load Balancing", "Redis Caching", "Kafka"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "ElasticSearch"],
  },
];

const SYSTEM_DESIGN_TOPICS = [
  "Distributed Systems", "Load Balancing", "Redis Caching", "Message Queues",
  "Database Sharding", "Rate Limiting", "CDN", "Microservices", "CAP Theorem",
];

const GITHUB_STATS = [
  { label: "Repositories", value: "24" },
  { label: "Contributions", value: "850+" },
  { label: "Stars earned", value: "120" },
  { label: "Pull Requests", value: "48" },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Naman Arya — Software Engineer | DSA & System Design</title>
        <meta
          name="description"
          content="Portfolio of Naman Arya, a Software Engineer specializing in scalable systems, efficient algorithms, and backend architecture."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <Hero />

      <div className="divider" />

      {/* ── Problem Solving ───────────────────────────────── */}
      <Section id="problem-solving">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Problem Solving</span>
            <h2 className="section-title">Algorithmic Excellence</h2>
            <p className="section-subtitle">
              Deep-seated passion for competitive programming and solving complex 
              architectural challenges with optimal time and space complexity.
            </p>
          </div>
          
          <motion.div 
            className={s.psGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {PROBLEM_SOLVING_CARDS.map((card) => (
              <motion.div key={card.label} variants={fadeUp} style={{ height: "100%" }}>
                <Card {...card} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            style={{ marginTop: '2.5rem', textAlign: 'center' }}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <a 
              href="https://leetcode.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={s.githubLink}
            >
              View LeetCode Profile ↗
            </a>
          </motion.div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── Projects ──────────────────────────────────────── */}
      <Section id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Engineering Projects</span>
            <h2 className="section-title">Real-world Systems</h2>
            <p className="section-subtitle">
              End-to-end technical implementations with focus on performance, 
              security, and scalable infrastructure.
            </p>
          </div>
          
          <motion.div 
            className={s.projectsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {PROJECTS.map((p) => (
              <motion.div key={p.slug} variants={fadeUp} style={{ height: "100%" }}>
                <ProjectCard {...p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── GitHub Section ────────────────────────────────── */}
      <Section id="github">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Open Source</span>
            <h2 className="section-title">Development Activity</h2>
          </div>
          
          <div className={s.githubCard}>
            <div className={s.githubHeader}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.2 22 16.447 22 12.021 22 6.484 17.522 2 12 2z"/>
              </svg>
              <h3 className={s.githubTitle}>GitHub Stats Overview</h3>
            </div>
            
            <div className={s.githubStats}>
              {GITHUB_STATS.map((stat) => (
                <div key={stat.label} className={s.statItem}>
                  <div className={s.statValue}>{stat.value}</div>
                  <div className={s.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
            
            <a 
              href="https://github.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={s.githubLink}
            >
              View Full Profile on GitHub
            </a>
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── System Design ─────────────────────────────────── */}
      <Section id="system-design">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Architecture</span>
            <h2 className="section-title">Distributed Systems & Design</h2>
          </div>
          <div className={s.sdCard}>
            <p className={s.sdText}>
              Extensive focus on designing systems for high availability, 
              reliability, and fault tolerance. Proficient in handling data consistency 
              trade-offs, cache invalidation strategies, and horizontal scaling. 
              Experienced with modern architectural patterns including event-driven 
              microservices and low-latency API design.
            </p>
            <div className={s.sdPillRow}>
              {SYSTEM_DESIGN_TOPICS.map((t) => (
                <span key={t} className={s.sdPill}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── Skills ────────────────────────────────────────── */}
      <Section id="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Technical Ledger</span>
            <h2 className="section-title">Skills & Proficiencies</h2>
          </div>
          
          <motion.div 
            className={s.skillsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {SKILLS.map(({ group, items }) => (
              <motion.div key={group} className={s.skillGroup} variants={fadeUp}>
                <div className={s.skillGroupTitle}>{group}</div>
                <ul className={s.skillList}>
                  {items.map((item) => (
                    <li key={item} className={s.skillItem}>
                      <span className={s.skillBullet} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── Contact ───────────────────────────────────────── */}
      <Section id="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Collaboration</span>
            <h2 className="section-title">Let&apos;s Build Together</h2>
            <p className="section-subtitle">
              Always open to discussing high-impact engineering roles, open source 
              contributions, or complex algorithmic problems.
            </p>
          </div>
          <div className={s.contactRow}>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className={s.contactLink}>
              GitHub
            </a>
            <a href="https://linkedin.com/in/" target="_blank" rel="noopener noreferrer" className={s.contactLink}>
              LinkedIn
            </a>
            <a href="mailto:naman@example.com" className={s.contactLink}>
              Email Me
            </a>
          </div>
        </div>
      </Section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer className={s.footer}>
        Handcrafted with Next.js & CSS Modules · {" "}
        <span style={{ color: "var(--accent)" }}>Naman Arya</span> © {new Date().getFullYear()}
      </footer>
    </>
  );
}

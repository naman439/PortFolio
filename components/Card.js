import { motion } from "framer-motion";
import styles from "./Card.module.css";

export default function Card({ icon, value, label, tags = [] }) {
  return (
    <motion.div
      className={styles.card}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      {icon && (
        <div className={styles.iconWrap} aria-hidden>
          {icon}
        </div>
      )}
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
      {tags.length > 0 && (
        <div className={styles.tags}>
          {tags.map((t) => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

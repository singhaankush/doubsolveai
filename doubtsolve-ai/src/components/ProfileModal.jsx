import { useAuth } from "../context/AuthContext";
import styles from "./ProfileModal.module.css";

const STATS = [
  { label: "Sessions", value: "—" },
  { label: "Topics Searched", value: "—" },
  { label: "Videos Found", value: "—" },
];

export default function ProfileModal({ onClose }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.avatarLg}>{user?.avatar}</div>
          <div>
            <h2 className={styles.name}>{user?.name}</h2>
            <p className={styles.email}>{user?.email}</p>
            <span className={styles.badge}>Student</span>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {STATS.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statVal}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Preferences */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Preferences</h3>
          <div className={styles.prefRow}>
            <div className={styles.prefInfo}>
              <span className={styles.prefLabel}>Default Resource</span>
              <span className={styles.prefSub}>What to show on every search</span>
            </div>
            <select className={styles.select}>
              <option value="both">Video + Notes</option>
              <option value="video">YT Video only</option>
              <option value="notes">Notes only</option>
            </select>
          </div>
          <div className={styles.prefRow}>
            <div className={styles.prefInfo}>
              <span className={styles.prefLabel}>Language</span>
              <span className={styles.prefSub}>Preferred content language</span>
            </div>
            <select className={styles.select}>
              <option>English</option>
              <option>Hindi</option>
              <option>Bengali</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}

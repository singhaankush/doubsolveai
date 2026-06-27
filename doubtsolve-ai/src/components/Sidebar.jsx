import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";
import ProfileModal from "./ProfileModal";
import styles from "./Sidebar.module.css";

function timeAgo(date) {
  const diff = (Date.now() - new Date(date)) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { sessions, activeId, newSession, setActiveId, deleteSession } = useChat();
  const [profileOpen, setProfileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <>
      <aside className={styles.sidebar}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.logo}>⬡</span>
          <span className={styles.brandName}>DoubtSolve AI</span>
        </div>

        {/* New chat button */}
        <button className={styles.newChat} onClick={newSession}>
          <span className={styles.plusIcon}>＋</span>
          New session
        </button>

        {/* Sessions */}
        <div className={styles.sessionsHeader}>Recent</div>
        <nav className={styles.sessions}>
          {sessions.length === 0 && (
            <p className={styles.empty}>No sessions yet. Start searching!</p>
          )}
          {sessions.map(s => (
            <div
              key={s.id}
              className={`${styles.sessionItem} ${s.id === activeId ? styles.active : ""}`}
              onClick={() => setActiveId(s.id)}
              onMouseEnter={() => setHoveredId(s.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <span className={styles.sessionIcon}>💬</span>
              <div className={styles.sessionMeta}>
                <span className={styles.sessionTitle}>{s.title || "New Chat"}</span>
                <span className={styles.sessionTime}>{timeAgo(s.createdAt)}</span>
              </div>
              {hoveredId === s.id && (
                <button
                  className={styles.deleteBtn}
                  onClick={e => { e.stopPropagation(); deleteSession(s.id); }}
                  title="Delete session"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* Profile footer */}
        <div className={styles.profileFooter} onClick={() => setProfileOpen(true)}>
          <div className={styles.avatar}>{user?.avatar}</div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{user?.name}</span>
            <span className={styles.profileEmail}>{user?.email}</span>
          </div>
          <span className={styles.settingsIcon}>⚙</span>
        </div>
      </aside>

      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}
    </>
  );
}

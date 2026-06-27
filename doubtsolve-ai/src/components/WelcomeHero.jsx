import { useAuth } from "../context/AuthContext";
import { useChat } from "../context/ChatContext";
import styles from "./WelcomeHero.module.css";

const SUGGESTIONS = [
  { icon: "⚛️", label: "React Hooks explained", filter: "video" },
  { icon: "🧬", label: "DNA replication process", filter: "both" },
  { icon: "📐", label: "Integration by parts", filter: "notes" },
  { icon: "⚡", label: "Ohm's Law & circuits", filter: "both" },
  { icon: "🧪", label: "Organic chemistry basics", filter: "video" },
  { icon: "💾", label: "Data structures & algorithms", filter: "both" },
];

export default function WelcomeHero() {
  const { user } = useAuth();
  const { newSession, sendMessage, activeId } = useChat();

  const handleSuggestion = ({ label, filter }) => {
    let id = activeId;
    if (!id) id = newSession();
    // Small delay so session is created before sending
    setTimeout(() => sendMessage(label, filter), 50);
  };

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className={styles.hero}>
      {/* Glow orb decoration */}
      <div className={styles.orb} />

      <div className={styles.greeting}>
        <span className={styles.wave}>👋</span>
        <h1>Hello, {firstName}</h1>
      </div>

      <p className={styles.headline}>
        Welcome to <strong>DoubtSolve AI</strong>
      </p>
      <p className={styles.sub}>
        Search any topic below — we'll surface the best YouTube videos and study notes
        so you spend time learning, not scrolling.
      </p>

      {/* Feature chips */}
      <div className={styles.featureRow}>
        {[
          { icon: "▶", text: "Curated YT Videos" },
          { icon: "📄", text: "Study Notes & PDFs" },
          { icon: "⚡", text: "Instant Results" },
        ].map(f => (
          <div key={f.text} className={styles.featureChip}>
            <span className={styles.chipIcon}>{f.icon}</span>
            {f.text}
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className={styles.suggestionsWrap}>
        <p className={styles.suggestLabel}>Try a topic →</p>
        <div className={styles.suggestions}>
          {SUGGESTIONS.map(s => (
            <button
              key={s.label}
              className={styles.suggestion}
              onClick={() => handleSuggestion(s)}
            >
              <span className={styles.suggIcon}>{s.icon}</span>
              <span>{s.label}</span>
              <span className={styles.filterPill}>
                {s.filter === "video" ? "Video" : s.filter === "notes" ? "Notes" : "Both"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

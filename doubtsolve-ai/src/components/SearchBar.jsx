import { useState, useRef } from "react";
import { useChat } from "../context/ChatContext";
import styles from "./SearchBar.module.css";

const FILTERS = [
  { value: "video", label: "YT Video", icon: "▶", desc: "Find the best YouTube explanations" },
  { value: "notes", label: "Notes", icon: "📄", desc: "Curated PDFs & study guides" },
  { value: "both", label: "Video + Notes", icon: "✦", desc: "Get everything at once" },
];

export default function SearchBar({ onSearch }) {
  const { activeId, newSession, sendMessage } = useChat();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("both");
  const [dropOpen, setDropOpen] = useState(false);
  const inputRef = useRef(null);

  const selectedFilter = FILTERS.find(f => f.value === filter);

  const handleSubmit = () => {
    const q = query.trim();
    if (!q) return;
    let id = activeId;
    if (!id) id = newSession();
    sendMessage(q, filter);
    setQuery("");
    if (onSearch) onSearch();
    inputRef.current?.focus();
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className={styles.wrap}>
      {/* Resource type dropdown */}
      <div className={styles.filterWrap}>
        <button
          className={styles.filterBtn}
          onClick={() => setDropOpen(p => !p)}
          aria-haspopup="listbox"
          aria-expanded={dropOpen}
        >
          <span className={styles.filterIcon}>{selectedFilter.icon}</span>
          <span className={styles.filterLabel}>{selectedFilter.label}</span>
          <span className={`${styles.chevron} ${dropOpen ? styles.open : ""}`}>›</span>
        </button>

        {dropOpen && (
          <div className={styles.dropdown} role="listbox">
            {FILTERS.map(f => (
              <button
                key={f.value}
                role="option"
                aria-selected={filter === f.value}
                className={`${styles.option} ${filter === f.value ? styles.selected : ""}`}
                onClick={() => { setFilter(f.value); setDropOpen(false); inputRef.current?.focus(); }}
              >
                <span className={styles.optIcon}>{f.icon}</span>
                <div>
                  <span className={styles.optLabel}>{f.label}</span>
                  <span className={styles.optDesc}>{f.desc}</span>
                </div>
                {filter === f.value && <span className={styles.check}>✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Text input */}
      <input
        ref={inputRef}
        className={styles.input}
        type="text"
        placeholder="Search any topic — e.g. React Hooks, Photosynthesis, Thermodynamics…"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={handleKey}
      />

      {/* Send button */}
      <button
        className={styles.sendBtn}
        onClick={handleSubmit}
        disabled={!query.trim()}
        aria-label="Search"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d="M3 10L17 3L10 17V10H3Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}

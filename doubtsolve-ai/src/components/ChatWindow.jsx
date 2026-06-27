import { useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext";
import styles from "./ChatWindow.module.css";

function VideoCard({ video }) {
  return (
    <div className={styles.videoCard}>
      <div className={styles.thumb}>{video.thumb}</div>
      <div className={styles.videoInfo}>
        <p className={styles.videoTitle}>{video.title}</p>
        <div className={styles.videoMeta}>
          <span className={styles.channel}>📺 {video.channel}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.stat}>🕐 {video.duration}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.stat}>👁 {video.views}</span>
        </div>
      </div>
      <button className={styles.watchBtn}>Watch ↗</button>
    </div>
  );
}

function NoteCard({ note }) {
  return (
    <div className={styles.noteCard}>
      <div className={styles.noteIcon}>{note.type === "PDF" ? "📕" : "📝"}</div>
      <div className={styles.noteInfo}>
        <p className={styles.noteTitle}>{note.title}</p>
        <div className={styles.noteMeta}>
          <span className={styles.tag}>{note.type}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.stat}>{note.pages ? `${note.pages} pages` : note.readTime}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.stat}>{note.source}</span>
        </div>
      </div>
      <button className={styles.readBtn}>Open ↗</button>
    </div>
  );
}

function ResultSection({ results, filter }) {
  const showVideos = filter === "video" || filter === "both";
  const showNotes = filter === "notes" || filter === "both";
  return (
    <div className={styles.results}>
      {showVideos && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>▶</span>
            <span>Top Videos</span>
          </div>
          {results.videos.map(v => <VideoCard key={v.id} video={v} />)}
        </div>
      )}
      {showNotes && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>📄</span>
            <span>Study Notes</span>
          </div>
          {results.notes.map(n => <NoteCard key={n.id} note={n} />)}
        </div>
      )}
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`${styles.msgRow} ${isUser ? styles.userRow : styles.aiRow}`}>
      {!isUser && (
        <div className={styles.aiAvatar}>⬡</div>
      )}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
        {isUser ? (
          <div className={styles.userQuery}>
            <span className={styles.queryIcon}>🔍</span>
            <span>{msg.text}</span>
            <span className={styles.filterTag}>
              {msg.filter === "video" ? "YT Video" : msg.filter === "notes" ? "Notes" : "Video + Notes"}
            </span>
          </div>
        ) : (
          <>
            <p className={styles.aiText}>{msg.text}</p>
            {msg.results && <ResultSection results={msg.results} filter={msg.filter} />}
          </>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className={`${styles.msgRow} ${styles.aiRow}`}>
      <div className={styles.aiAvatar}>⬡</div>
      <div className={`${styles.bubble} ${styles.aiBubble} ${styles.typing}`}>
        <span /><span /><span />
      </div>
    </div>
  );
}

export default function ChatWindow() {
  const { activeSession } = useChat();
  const bottomRef = useRef(null);

  const messages = activeSession?.messages || [];
  const lastMsg = messages[messages.length - 1];
  const showTyping = lastMsg?.role === "user";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showTyping]);

  return (
    <div className={styles.window}>
      {messages.map(msg => (
        <Message key={msg.id} msg={msg} />
      ))}
      {showTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}

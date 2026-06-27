import { useChat } from "../context/ChatContext";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import ChatWindow from "../components/ChatWindow";
import WelcomeHero from "../components/WelcomeHero";
import styles from "./MainPage.module.css";

export default function MainPage() {
  const { activeSession } = useChat();
  const hasMessages = activeSession?.messages?.length > 0;

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.main}>
        {/* Scrollable content area */}
        <div className={styles.content}>
          {hasMessages ? (
            <div className={styles.chatArea}>
              <ChatWindow />
            </div>
          ) : (
            <WelcomeHero />
          )}
        </div>

        {/* Fixed search bar at bottom */}
        <div className={styles.searchDock}>
          <div className={styles.searchInner}>
            <SearchBar />
            <p className={styles.hint}>
              DoubtSolve AI curates the best resources — always free for students.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

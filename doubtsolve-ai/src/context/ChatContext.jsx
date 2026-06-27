import { createContext, useContext, useState, useCallback } from "react";

const ChatContext = createContext(null);

const generateId = () => Math.random().toString(36).slice(2, 9);

const MOCK_RESULTS = {
  "react hooks": {
    videos: [
      { id: 1, title: "React Hooks Crash Course – Traversy Media", channel: "Traversy Media", duration: "1:10:22", views: "2.1M", thumb: "⚛️" },
      { id: 2, title: "useState & useEffect Deep Dive", channel: "Fireship", duration: "14:38", views: "890K", thumb: "🎣" },
    ],
    notes: [
      { id: 1, title: "React Hooks – Complete Cheatsheet", type: "PDF", pages: 12, source: "DevDocs" },
      { id: 2, title: "Hooks Rules & Patterns", type: "Article", readTime: "8 min", source: "Dan Abramov" },
    ],
  },
  default: {
    videos: [
      { id: 1, title: `Best Video on this topic (Top Pick)`, channel: "DoubtSolve Curated", duration: "18:45", views: "1.4M", thumb: "🎬" },
      { id: 2, title: `Concept Explained Simply`, channel: "Study With Me", duration: "22:10", views: "560K", thumb: "📽️" },
    ],
    notes: [
      { id: 1, title: `Concise Notes – Study Guide`, type: "PDF", pages: 8, source: "DoubtSolve AI" },
      { id: 2, title: `Quick Reference Sheet`, type: "Markdown", readTime: "5 min", source: "Community" },
    ],
  },
};

function getResults(query) {
  const key = Object.keys(MOCK_RESULTS).find(k => query.toLowerCase().includes(k));
  return MOCK_RESULTS[key] || MOCK_RESULTS.default;
}

export function ChatProvider({ children }) {
  const [sessions, setSessions] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const activeSession = sessions.find(s => s.id === activeId) || null;

  const newSession = useCallback(() => {
    const id = generateId();
    const session = { id, title: "New Chat", createdAt: new Date(), messages: [] };
    setSessions(prev => [session, ...prev]);
    setActiveId(id);
    return id;
  }, []);

  const sendMessage = useCallback((query, filter) => {
    const userMsg = { id: generateId(), role: "user", text: query, filter, ts: new Date() };

    setSessions(prev => prev.map(s =>
      s.id === activeId
        ? { ...s, title: s.messages.length === 0 ? query.slice(0, 40) : s.title, messages: [...s.messages, userMsg] }
        : s
    ));

    // Simulate AI response
    setTimeout(() => {
      const results = getResults(query);
      const aiMsg = {
        id: generateId(),
        role: "assistant",
        text: `Here are the best resources for **"${query}"**:`,
        filter,
        results,
        ts: new Date(),
      };
      setSessions(prev => prev.map(s =>
        s.id === activeId ? { ...s, messages: [...s.messages, aiMsg] } : s
      ));
    }, 900);
  }, [activeId]);

  const deleteSession = useCallback((id) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (activeId === id) setActiveId(null);
  }, [activeId]);

  return (
    <ChatContext.Provider value={{ sessions, activeSession, activeId, newSession, sendMessage, setActiveId, deleteSession }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => useContext(ChatContext);

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in both fields."); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const ok = login(email, password);
    if (!ok) setError("Invalid credentials. Please try again.");
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      {/* Left panel */}
      <div className={styles.panel}>
        <div className={styles.brand}>
          <span className={styles.logo}>⬡</span>
          <span className={styles.brandName}>DoubtSolve AI</span>
        </div>
        <div className={styles.tagline}>
          <h1>Learn without the scroll.</h1>
          <p>Get the best videos and notes for any topic — curated by AI, built for students.</p>
        </div>
        <div className={styles.pills}>
          {["Physics", "React JS", "Organic Chemistry", "Data Structures", "History", "Machine Learning"].map(t => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className={styles.formSide}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Sign in</h2>
          <p className={styles.cardSub}>Welcome back — let's find your next resource.</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email" type="email" placeholder="you@student.edu"
                value={email} onChange={e => setEmail(e.target.value)}
                className={styles.input}
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <div className={styles.passWrap}>
                <input
                  id="password" type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)}
                  className={styles.input}
                  autoComplete="current-password"
                />
                <button type="button" className={styles.eye} onClick={() => setShowPass(p => !p)}>
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {error && <p className={styles.error}>⚠ {error}</p>}

            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : "Continue"}
            </button>
          </form>

          <p className={styles.hint}>Use any email + password to demo the app.</p>
        </div>
      </div>
    </div>
  );
}

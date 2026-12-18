import { useState } from "react";

const API_KEY = "YOUR_GEMINI_API_KEY"; // Paste your key from aistudio.google.com
const MODEL = "gemini-2.5-flash";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("Ask me anything. I don't store history—just fast answers.");
  const [loading, setLoading] = useState(false);

  const askBot = async (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    if (!API_KEY || API_KEY === "YOUR_GEMINI_API_KEY") {
      setAnswer("Add your Gemini API key to the API_KEY constant at the top of App.jsx first.");
      return;
    }

    setLoading(true);
    setAnswer("Thinking...");

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": API_KEY,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: trimmed }] }],
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response returned.";
      setAnswer(text);
    } catch (err) {
      setAnswer(`Error: ${err.message}`);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.dot} />
          <h1 style={styles.title}>Stateless AI Chat</h1>
        </div>

        <div style={styles.answerBox}>
          <p style={styles.answerText}>{answer}</p>
        </div>

        <form onSubmit={askBot} style={styles.form}>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question..."
            disabled={loading}
            style={styles.input}
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            style={styles.button}
          >
            {loading ? "..." : "Ask"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#121212",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "560px",
    backgroundColor: "#1A1A1A",
    border: "1px solid #2E2E2E",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    backgroundColor: "#00D6C9",
  },
  title: {
    margin: 0,
    fontSize: "1.15rem",
    fontWeight: 600,
    color: "#F5F0E6",
    letterSpacing: "0.01em",
  },
  answerBox: {
    minHeight: "140px",
    maxHeight: "340px",
    overflowY: "auto",
    backgroundColor: "#121212",
    border: "1px solid #2A2A2A",
    borderRadius: "10px",
    padding: "16px",
    marginBottom: "16px",
  },
  answerText: {
    margin: 0,
    color: "#F5F0E6",
    fontSize: "0.95rem",
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  form: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #333333",
    backgroundColor: "#121212",
    color: "#F5F0E6",
    fontSize: "0.95rem",
    outline: "none",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00D6C9",
    color: "#121212",
    fontWeight: 600,
    fontSize: "0.95rem",
    cursor: "pointer",
  },
};

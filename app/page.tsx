"use client";

import { useEffect, useState } from "react";

type Email = {
  id: string;
  subject?: string;
  snippet?: string;
  category?: string;
  summary?: string;
};

export default function Home() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState<boolean>(true);

  useEffect(() => {
    async function loadEmails() {
      setLoading(true);
      setError(null);

      try {
        const emailRes = await fetch("/api/emails");
        if (emailRes.status === 401) {
          setConnected(false);
          setEmails([]);
          return;
        }
        if (!emailRes.ok) throw new Error("Could not load emails.");

        const rawEmails = await emailRes.json();

        const analyzeRes = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(rawEmails),
        });

        if (!analyzeRes.ok) throw new Error("Could not analyze emails.");

        const analyzed = await analyzeRes.json();
        setEmails(analyzed);
        setConnected(true);
      } catch (err) {
        setError((err as Error).message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadEmails();
  }, []);

  async function handleReply(email: Email) {
    const replyRes = await fetch("/api/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(email),
    });

    if (!replyRes.ok) {
      alert("Unable to generate a reply.");
      return;
    }

    const data = await replyRes.json();
    alert(data.reply);
  }

  return (
    <main style={{ padding: 24, maxWidth: 960, margin: "0 auto" }}>
      <header style={{ marginBottom: 28 }}>
        <p style={{ margin: 0, color: "#8b94a6" }}>AI Inbox Cleaner</p>
        <h1 style={{ margin: "8px 0 0", fontSize: 36 }}>Summarize your inbox fast</h1>
        <p style={{ marginTop: 12, color: "#475569", maxWidth: 640 }}>
          Connect Gmail, get AI summaries and categories, and generate a reply draft with one click.
        </p>
      </header>

      {loading && <p>Loading emails…</p>}
      {error && <p style={{ color: "#b91c1c" }}>{error}</p>}

      {!loading && !connected ? (
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Connect your Gmail account</h2>
          <p style={{ marginBottom: 20, color: "#475569" }}>
            This project supports Google OAuth, so you can fetch your inbox without manually pasting tokens.
          </p>
          <a
            href="/api/auth"
            style={{
              display: "inline-block",
              background: "#0f172a",
              color: "#fff",
              padding: "10px 18px",
              borderRadius: 10,
              textDecoration: "none",
            }}
          >
            Connect Gmail
          </a>
        </div>
      ) : null}

      <section style={{ display: "grid", gap: 16, marginTop: 16 }}>
        {emails.map((email) => (
          <article
            key={email.id}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: 16,
              padding: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>{email.subject || "No subject"}</h2>
                <p style={{ margin: 0, color: "#475569" }}>{email.snippet || "No preview available."}</p>
              </div>
              <span
                style={{
                  background: "#eef2ff",
                  color: "#4338ca",
                  borderRadius: 999,
                  alignSelf: "start",
                  fontSize: 12,
                  padding: "6px 12px",
                }}
              >
                {email.category || "unknown"}
              </span>
            </div>

            <p style={{ marginTop: 16, color: "#334155" }}><strong>Summary:</strong> {email.summary || "Not available."}</p>

            <button
              style={{
                marginTop: 16,
                background: "#0f172a",
                color: "#fff",
                border: "none",
                padding: "10px 16px",
                borderRadius: 10,
              }}
              onClick={() => handleReply(email)}
            >
              Generate reply
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

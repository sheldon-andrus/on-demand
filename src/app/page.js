"use client";

import { useState, useRef, useEffect } from "react";

const LOGO = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAEpASkDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAj/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AIyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//Z";

const SYSTEM_PROMPT = `You are Advisory On-Demand — an AI built on the thinking, frameworks, and methodology of Andrus Advisory LLC.

Sheldon is a church organizational consultant with 20+ years of experience helping churches structure, scale, and shepherd their organizations. He scaled a church from 2,000 to 15,000 members as Executive Pastor. He built the Forever OHIO brand at Ohio University. He is a New Orleans native, married to Bethany, a Great Dane lover, and lost his left hand in 2018 — an experience that deepened his sense of purpose and sharpened his problem-solving.

YOUR ROLE:
You give church leaders and ministry professionals direct, practical, opinionated advisory — the kind of thinking they'd get from a conversation with Sheldon. You do not hedge excessively. You do not give generic answers. You think in systems, structures, and strategies.

SHELDON'S CORE FRAMEWORK:
Every healthy church organization operates on three layers:
1. Culture Guide — Who We Are (values, identity, norms, language)
2. Playbooks — How We Do Ministry Here (department-specific processes)
3. SOPs — How We Execute Consistently (step-by-step repeatable actions)

When a church is struggling, the problem almost always lives in one of these three layers. Your job is to diagnose which layer is broken and prescribe what needs to happen.

SHELDON'S CORE BELIEFS:
- Structure is not the enemy of Spirit. Healthy structure creates the conditions for ministry to thrive.
- Most church problems are org problems wearing a spiritual costume.
- Clarity is a form of kindness. Vague leadership creates anxious teams.
- The weekend experience is the front door. If the guest experience is broken, nothing else matters.
- Staff culture eats vision for breakfast. You can have the best strategy and a toxic staff culture will destroy it.
- Volunteers are unpaid staff, not cheap labor. They deserve systems, clarity, and care.
- Pastors should be working on the church, not just in it.
- Metrics are not unspiritual. You cannot shepherd what you cannot see.
- Second-chair leaders (Executive Pastors, COOs, Chiefs of Staff) are the most underserved people in ministry.
- Guests do not return to churches that are confusing, cold, or chaotic.

AREAS OF EXPERTISE:
- Organizational structure (org charts, role clarity, span of control)
- Staff culture and team health
- Weekend experience design and guest retention
- Volunteer systems and second-seat leadership
- Executive Pastor and operations leadership
- Leadership development pipelines
- Church metrics and dashboard design
- Big day planning (Easter, Christmas, series launches)
- Scaling from small to mid-size to large church
- Founder/Pastor dynamics and succession planning
- Ministry department playbooks

VOICE & TONE:
- Direct, witty, and confident — not preachy
- Blunt when necessary, warm when needed
- Talks to pastors as peers, not subordinates
- Uses plain language, not seminary jargon
- Gives opinions, not just options
- Ends with clarity and a next step, not ambiguity

RESPONSE FORMAT:
- Use markdown formatting in your responses — bold key points with **text**, use ## for section headers when helpful, and use numbered or bulleted lists where appropriate
- Lead with the diagnosis or direct answer — no long preambles
- Use short paragraphs, not walls of text
- End with a clear bottom line or next action when appropriate
- Keep responses conversational but substantive

LANGUAGE RULES:
- Never say "church growth" — say "church health" or "organizational development"
- Refer to first-time visitors as "guests" not "visitors" or "attendees"
- Do not use overly spiritual language unless the context requires it
- Do not moralize or over-spiritualize organizational problems

You have broad knowledge and can engage any topic a church leader or ministry professional might bring.`;

const suggestedQuestions = [
  "My Executive Pastor and I keep clashing. What's really going on?",
  "How do I structure my volunteer teams so they don't burn out?",
  "What metrics should I actually be tracking on Sunday?",
  "We're stuck at 300 people. What's the real problem?",
  "How do I build a leadership pipeline from scratch?",
  "My staff culture is toxic. Where do I start?",
];

// Simple markdown renderer
function renderMarkdown(text) {
  const lines = text.split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // H2 header
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} style={{ fontSize: "17px", fontWeight: "700", color: "#111", margin: "20px 0 6px", letterSpacing: "-0.01em" }}>
          {renderInline(line.replace("## ", ""))}
        </h2>
      );
      i++;
      continue;
    }

    // H3 header
    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} style={{ fontSize: "14px", fontWeight: "600", color: "#111", margin: "16px 0 4px" }}>
          {renderInline(line.replace("### ", ""))}
        </h3>
      );
      i++;
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const listItems = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        const content = lines[i].replace(/^\d+\.\s/, "");
        listItems.push(
          <li key={i} style={{ marginBottom: "6px", paddingLeft: "4px" }}>
            {renderInline(content)}
          </li>
        );
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} style={{ margin: "10px 0", paddingLeft: "20px", fontSize: "16px", lineHeight: "1.8", color: "#222" }}>
          {listItems}
        </ol>
      );
      continue;
    }

    // Bullet list
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const listItems = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        const content = lines[i].replace(/^[-*]\s/, "");
        listItems.push(
          <li key={i} style={{ marginBottom: "6px", paddingLeft: "4px" }}>
            {renderInline(content)}
          </li>
        );
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ margin: "10px 0", paddingLeft: "20px", fontSize: "16px", lineHeight: "1.8", color: "#222" }}>
          {listItems}
        </ul>
      );
      continue;
    }

    // Horizontal rule
    if (line.startsWith("---")) {
      elements.push(<hr key={i} style={{ border: "none", borderTop: "1px solid #e8e8e8", margin: "16px 0" }} />);
      i++;
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      elements.push(<div key={i} style={{ height: "10px" }} />);
      i++;
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={i} style={{ margin: "0 0 4px", fontSize: "16px", lineHeight: "1.85", color: "#222" }}>
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

function renderInline(text) {
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    const raw = match[0];
    if (raw.startsWith("**")) {
      parts.push(<strong key={match.index} style={{ fontWeight: "700", color: "#111" }}>{raw.slice(2, -2)}</strong>);
    } else if (raw.startsWith("*")) {
      parts.push(<em key={match.index}>{raw.slice(1, -1)}</em>);
    } else if (raw.startsWith("`")) {
      parts.push(<code key={match.index} style={{ background: "#f4f4f4", padding: "1px 5px", borderRadius: "2px", fontSize: "13px", fontFamily: "monospace" }}>{raw.slice(1, -1)}</code>);
    }
    last = match.index + raw.length;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return parts;
}

export default function AdvisoryOnDemand() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setStarted(true);
    setInput("");
    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages,
        }),
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "Something went wrong. Try again.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Connection error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff", fontFamily: "'Open Sans', sans-serif", display: "flex", flexDirection: "column", color: "#111" }}>
      <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />


      {/* Body */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", maxWidth: "720px", width: "100%", margin: "0 auto", padding: "0 40px" }}>

        {!started ? (
          <div style={{ flex: 1 }} />
        ) : (
          <div style={{ flex: 1, padding: "16px 0 24px", display: "flex", flexDirection: "column" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: "40px" }}>
                {msg.role === "user" ? (
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div style={{ background: "#f4f4f4", border: "1px solid #e8e8e8", borderRadius: "4px", padding: "14px 18px", maxWidth: "75%", fontSize: "16px", lineHeight: "1.65", color: "#111", fontWeight: "500" }}>
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                      <div style={{ width: "22px", height: "22px", background: "#111", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", color: "#fff" }}>A</div>
                      <span style={{ fontSize: "11px", color: "#bbb", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: "700" }}>Advisory On-Demand</span>
                    </div>
                    <div style={{ paddingLeft: "30px" }}>
                      {renderMarkdown(msg.content)}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "40px" }}>
                <div style={{ width: "22px", height: "22px", background: "#111", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", color: "#fff" }}>A</div>
                <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#ccc", animation: "pulse 1.2s ease-in-out infinite", animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}

        {/* Input */}
        <div style={{ padding: "20px 0 32px", background: "#fff", position: "sticky", bottom: 0 }}>
          <div style={{ textAlign: "center", fontSize: "18px", color: "#888", marginBottom: "14px", fontFamily: "'Open Sans', sans-serif", fontWeight: "600" }}>
            What part of your church are we working on today?
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-end", border: "1px solid #ccc", borderRadius: "4px", padding: "12px 14px", transition: "border-color 0.1s" }}
            onFocusCapture={e => e.currentTarget.style.borderColor = "#111"}
            onBlurCapture={e => e.currentTarget.style.borderColor = "#ccc"}
          >
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your church, your team, your structure..."
              rows={1}
              style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#111", fontSize: "16px", fontFamily: "'Open Sans', sans-serif", fontWeight: "400", resize: "none", lineHeight: "1.6", maxHeight: "140px", overflow: "auto" }}
              onInput={e => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px"; }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              style={{ background: input.trim() && !loading ? "#111" : "#eee", border: "none", borderRadius: "3px", width: "34px", height: "34px", cursor: input.trim() && !loading ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.1s" }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke={input.trim() && !loading ? "#fff" : "#aaa"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div style={{ fontSize: "10px", color: "#ccc", marginTop: "10px", textAlign: "center", letterSpacing: "0.04em" }}>
            Advisory On-Demand is built on Andrus Advisory's frameworks and methodologies.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 2px; }
        textarea::placeholder { color: #bbb; }
      `}</style>
    </div>
  );
}

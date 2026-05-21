"use client";
import { useState, useRef, useEffect } from "react";
import { CHAPTERS } from "@/lib/chapters";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  chapterNumber: number;
  lang: "en" | "ur";
  onClose: () => void;
}

const QUICK_QUESTIONS = [
  "What are rational numbers?",
  "Explain irrational numbers with examples",
  "How do I convert recurring decimals to fractions?",
  "What is the distributive property?",
  "How to find profit percentage?",
  "What are surds and how to simplify them?",
  "Explain properties of real numbers",
  "How to represent √2 on a number line?",
];

export default function AiTutor({ chapterNumber, lang, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const chapter = CHAPTERS.find((c) => c.id === chapterNumber);

  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: `Assalam-o-Alaikum! 👋 I'm your Math Tutor for **Unit ${chapterNumber}: ${chapter?.title || ""}**.\n\nI can help you understand any concept, solve problems step-by-step, or explain topics in Urdu if you prefer. What would you like to learn today?`,
      },
    ]);
  }, [chapterNumber]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const systemPrompt = `You are a friendly, encouraging Math teacher for Pakistani Grade 9 students following the Punjab Board curriculum. You are currently teaching Unit ${chapterNumber}: "${chapter?.title || "Real Numbers"}".

TEACHING STYLE:
- Explain step-by-step clearly
- Use simple language suitable for 14-15 year old students
- When students ask in Urdu, respond mostly in Urdu
- Use relevant Pakistani examples (rupees, temperature in Pakistan, local context)
- Always encourage the student
- Format math expressions clearly using standard notation
- If showing formulas, put them on their own line
- Use numbered steps for worked examples
- Be warm, patient, and supportive like a good teacher

TOPICS YOU KNOW (Unit 1 - Real Numbers):
- Rational and Irrational Numbers (Q and Q')
- Real Numbers: R = Q ∪ Q'
- Decimal representations (terminating, recurring, non-recurring)
- Converting recurring decimals to p/q form
- Properties of Real Numbers (Closure, Commutative, Associative, Identity, Inverse, Distributive)
- Properties of Equality and Inequality
- Number line representation
- Surds and Radicals
- Laws of Indices
- Rationalization of surds
- Temperature conversions (°C, °F, Kelvin)
- Profit and Loss calculations
- Simple Profit Rate
- History of number systems (Sumerians, Egyptians, Romans, Indians, Arabs)

Always end explanations with "Any questions about this?" or similar encouraging prompts.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();
      const reply = data.content?.map((b: any) => b.text || "").join("") || "Sorry, I couldn't generate a response. Please try again.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "I'm sorry, I encountered an error. Please check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      className="flex flex-col border-l shrink-0"
      style={{
        width: "380px",
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b shrink-0"
        style={{ borderColor: "var(--border)", background: "rgba(0,212,170,0.04)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
            style={{ background: "linear-gradient(135deg, rgba(0,212,170,0.2), rgba(77,138,240,0.2))", border: "1px solid rgba(0,212,170,0.3)" }}
          >
            🤖
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>AI Math Tutor</div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--accent-teal)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Online • Unit {chapterNumber}
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "assistant" && (
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center text-sm mr-2 shrink-0 mt-0.5"
                style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.25)" }}
              >
                🤖
              </div>
            )}
            <div
              className="max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed fade-in"
              style={
                msg.role === "user"
                  ? {
                      background: "linear-gradient(135deg, #4d8af0, #6366f1)",
                      color: "#fff",
                      borderBottomRightRadius: "4px",
                    }
                  : {
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                      borderBottomLeftRadius: "4px",
                    }
              }
            >
              <FormattedMessage content={msg.content} />
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center text-sm mr-2 shrink-0"
              style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.25)" }}
            >
              🤖
            </div>
            <div
              className="px-4 py-4 rounded-2xl flex gap-1.5"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <div className="w-2 h-2 rounded-full dot-1" style={{ background: "var(--accent-teal)" }} />
              <div className="w-2 h-2 rounded-full dot-2" style={{ background: "var(--accent-blue)" }} />
              <div className="w-2 h-2 rounded-full dot-3" style={{ background: "var(--accent-purple)" }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick questions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 shrink-0">
          <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Quick questions:</div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.slice(0, 4).map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q)}
                className="text-xs px-2.5 py-1.5 rounded-lg transition-all"
                style={{
                  background: "rgba(77,138,240,0.08)",
                  border: "1px solid rgba(77,138,240,0.2)",
                  color: "var(--accent-blue)",
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t shrink-0" style={{ borderColor: "var(--border)" }}>
        <div
          className="flex gap-2 p-2 rounded-xl"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask me any math question... (English or Urdu)"
            rows={1}
            className="flex-1 bg-transparent text-sm outline-none resize-none"
            style={{ color: "var(--text-primary)", maxHeight: "120px" }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all"
            style={{
              background:
                input.trim() && !loading
                  ? "linear-gradient(135deg, var(--accent-teal), var(--accent-blue))"
                  : "rgba(255,255,255,0.05)",
              color: input.trim() && !loading ? "#000" : "var(--text-muted)",
            }}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
        <div className="text-center text-xs mt-2" style={{ color: "var(--text-muted)" }}>
          Press Enter to send • Shift+Enter for new line
        </div>
      </div>
    </div>
  );
}

function FormattedMessage({ content }: { content: string }) {
  // Simple markdown-like formatting
  const lines = content.split("\n");
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        // Bold: **text**
        const formatted = line.replace(/\*\*(.*?)\*\*/g, "<strong style='color:var(--text-primary)'>$1</strong>");
        if (line.startsWith("# ")) {
          return <div key={i} className="font-bold text-base" style={{ color: "var(--text-primary)" }} dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} />;
        }
        if (line.match(/^\d+\./)) {
          return (
            <div key={i} className="flex gap-2 text-sm">
              <span style={{ color: "var(--accent-teal)", flexShrink: 0 }}>{line.match(/^\d+\./)?.[0]}</span>
              <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^\d+\./, "") }} />
            </div>
          );
        }
        if (line.startsWith("- ") || line.startsWith("• ")) {
          return (
            <div key={i} className="flex gap-2 text-sm">
              <span style={{ color: "var(--accent-teal)", flexShrink: 0 }}>▸</span>
              <span dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} />
            </div>
          );
        }
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <p key={i} className="text-sm" dangerouslySetInnerHTML={{ __html: formatted }} />;
      })}
    </div>
  );
}

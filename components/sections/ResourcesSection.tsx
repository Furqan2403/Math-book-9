"use client";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

const TYPE_ICONS: Record<string, string> = {
  youtube: "▶️",
  website: "🌐",
  book: "📚",
};

const TYPE_COLORS: Record<string, string> = {
  youtube: "#f43f5e",
  website: "#4d8af0",
  book: "#f59e0b",
};

export default function ResourcesSection({ data, lang }: Props) {
  const isUrdu = lang === "ur";
  const resources = data.resources || [];

  return (
    <div className="space-y-5 fade-in" dir={isUrdu ? "rtl" : "ltr"}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">🔗</span>
        <h2
          className={`text-lg font-semibold ${isUrdu ? "urdu" : ""}`}
          style={{ color: "var(--text-primary)" }}
        >
          {isUrdu ? "سیکھنے کے وسائل" : "Learning Resources"}
        </h2>
      </div>

      <div className="grid gap-4">
        {resources.map((res, i) => {
          const color = TYPE_COLORS[res.type] || "var(--accent-teal)";
          const icon = TYPE_ICONS[res.type] || "📎";
          return (
            <a
              key={i}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl transition-all group"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${color}55`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: `${color}18`, color }}
                    >
                      {res.platform}
                    </span>
                    <span className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>
                      {res.type}
                    </span>
                  </div>

                  {/* Title */}
                  <div
                    className={`text-sm font-medium mb-1.5 group-hover:underline ${isUrdu ? "urdu" : ""}`}
                    style={{ color: "var(--text-primary)" }}
                  >
                    {isUrdu ? res.title.ur : res.title.en}
                  </div>

                  {/* Description */}
                  <div
                    className={`text-xs leading-relaxed ${isUrdu ? "urdu" : ""}`}
                    style={{ color: "var(--text-muted)" }}
                  >
                    {isUrdu ? res.description.ur : res.description.en}
                  </div>
                </div>

                <div className="shrink-0" style={{ color: "var(--text-muted)" }}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
"use client";
import { ChapterMeta } from "@/types/chapter";

interface SidebarProps {
  chapters: ChapterMeta[];
  activeChapter: number;
  onSelect: (id: number) => void;
  open: boolean;
  onToggle: () => void;
}

export default function Sidebar({ chapters, activeChapter, onSelect, open, onToggle }: SidebarProps) {
  if (!open) return null;

  return (
    <div
      className="flex flex-col border-r shrink-0"
      style={{
        width: "260px",
        background: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b" style={{ borderColor: "var(--border)" }}>
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent-teal)" }}>
            Chapters
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            13 Units
          </div>
        </div>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          style={{ color: "var(--text-muted)" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7M18 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Chapter list */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
        {chapters.map((ch) => {
          const isActive = ch.id === activeChapter;
          return (
            <button
              key={ch.id}
              onClick={() => ch.available && onSelect(ch.id)}
              className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all"
              style={{
                background: isActive
                  ? "linear-gradient(135deg, rgba(0,212,170,0.12), rgba(77,138,240,0.12))"
                  : "transparent",
                borderColor: isActive ? "rgba(0,212,170,0.4)" : "transparent",
                opacity: ch.available ? 1 : 0.45,
                cursor: ch.available ? "pointer" : "not-allowed",
              }}
            >
              {/* Icon circle */}
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                style={{
                  background: isActive
                    ? `${ch.color}22`
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${isActive ? ch.color + "55" : "transparent"}`,
                  color: isActive ? ch.color : "var(--text-muted)",
                }}
              >
                {ch.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className="text-xs font-medium truncate"
                  style={{ color: isActive ? "var(--text-primary)" : "var(--text-secondary)" }}
                >
                  Unit {ch.number}
                </div>
                <div
                  className="text-xs truncate"
                  style={{ color: isActive ? ch.color : "var(--text-muted)" }}
                >
                  {ch.title}
                </div>
              </div>

              {/* Available badge */}
              {!ch.available && (
                <div className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}>
                  Soon
                </div>
              )}
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: ch.color }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom info */}
      <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
        <div
          className="text-xs p-3 rounded-xl"
          style={{ background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.15)" }}
        >
          <div className="font-semibold text-xs mb-1" style={{ color: "var(--accent-teal)" }}>
            💡 Study Tip
          </div>
          <div className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Use the AI Tutor to ask questions about any topic in the chapter.
          </div>
        </div>
      </div>
    </div>
  );
}

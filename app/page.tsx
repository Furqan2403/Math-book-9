"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ChapterView from "@/components/ChapterView";
import AiTutor from "@/components/AiTutor";
import { CHAPTERS } from "@/lib/chapters";

export default function Home() {
  const [activeChapter, setActiveChapter] = useState(1);
  const [showTutor, setShowTutor] = useState(false);
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-primary)" }}>
      <Sidebar chapters={CHAPTERS} activeChapter={activeChapter} onSelect={setActiveChapter} open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-3 border-b shrink-0" style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}>
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <button onClick={() => setSidebarOpen(true)} className="text-gray-400 hover:text-white p-1 rounded">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            )}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg, #00d4aa, #4d8af0)", color: "#fff" }}>M</div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>MathBook</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Grade 9 • Punjab Board</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: "var(--border)" }}>
              <button onClick={() => setLang("en")} className="px-3 py-1.5 text-xs font-medium transition-all" style={{ background: lang === "en" ? "var(--accent-teal)" : "transparent", color: lang === "en" ? "#000" : "var(--text-secondary)" }}>EN</button>
              <button onClick={() => setLang("ur")} className="px-3 py-1.5 text-xs font-medium transition-all" style={{ background: lang === "ur" ? "var(--accent-teal)" : "transparent", color: lang === "ur" ? "#000" : "var(--text-secondary)" }}>اردو</button>
            </div>
            <button onClick={() => setShowTutor(!showTutor)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all" style={{ background: showTutor ? "linear-gradient(135deg, #00d4aa, #4d8af0)" : "rgba(0,212,170,0.1)", color: showTutor ? "#000" : "var(--accent-teal)", border: "1px solid", borderColor: showTutor ? "transparent" : "rgba(0,212,170,0.3)" }}>
              <span>🤖</span>
              <span>{showTutor ? "Close Tutor" : "AI Tutor"}</span>
            </button>
          </div>
        </div>
        <div className="flex-1 flex overflow-hidden min-h-0">
          <ChapterView chapterNumber={activeChapter} lang={lang} tutorOpen={showTutor} />
          {showTutor && <AiTutor chapterNumber={activeChapter} lang={lang} onClose={() => setShowTutor(false)} />}
        </div>
      </div>
    </div>
  );
}

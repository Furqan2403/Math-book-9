"use client";
import { useState, useEffect } from "react";
import { ChapterFile } from "@/types/chapter";
import IntroSection from "./sections/IntroSection";
import HistorySection from "./sections/HistorySection";
import TopicsSection from "./sections/TopicsSection";
import ApplicationsSection from "./sections/ApplicationsSection";
import ExercisesSection from "./sections/ExercisesSection";
import ResourcesSection from "./sections/ResourcesSection";
import RevisionSection from "./sections/RevisionSection";
import FaqsSection from "./sections/FaqsSection";
import DefinitionsSection from "./sections/DefinationSection";

interface Props {
  chapterNumber: number;
  lang: "en" | "ur";
  tutorOpen: boolean;
}

const TABS = [
  { id: "intro", en: "Overview", ur: "جائزہ", icon: "📖" },
  { id: "history", en: "History", ur: "تاریخ", icon: "🏛️" },
  { id: "topics", en: "Topics", ur: "عنوانات", icon: "📐" },
  { id: "applications", en: "Applications", ur: "استعمالات", icon: "🌍" },
  { id: "exercises", en: "Exercises", ur: "مشقیں", icon: "✏️" },
  { id: "definitions", en: "Definitions", ur: "تعریفات", icon: "📝" },
  { id: "faqs", en: "FAQ's", ur: "سوالات", icon: "❓" },
  { id: "revision", en: "Quick Revision", ur: "فوری نظرثانی", icon: "⚡" },
  { id: "resources", en: "Resources", ur: "وسائل", icon: "🔗" },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function ChapterView({ chapterNumber, lang, tutorOpen }: Props) {
  const [data, setData] = useState<ChapterFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("intro");
  const isUr = lang === "ur";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);
    setActiveTab("intro");
    const num = String(chapterNumber).padStart(2, "0");
    fetch(`/chapters/chapter_${num}.json`)
      .then((r) => {
        if (!r.ok) throw new Error("Chapter not available yet.");
        return r.json();
      })
      .then((d) => { setData(d); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [chapterNumber]);

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="flex gap-2 justify-center mb-4">
          <div className="w-3 h-3 rounded-full dot-1" style={{ background: "var(--accent-teal)" }} />
          <div className="w-3 h-3 rounded-full dot-2" style={{ background: "var(--accent-blue)" }} />
          <div className="w-3 h-3 rounded-full dot-3" style={{ background: "var(--accent-purple)" }} />
        </div>
        <div className="text-sm" style={{ color: "var(--text-muted)" }}>
          {isUr ? "باب لوڈ ہو رہا ہے..." : "Loading chapter..."}
        </div>
      </div>
    </div>
  );

  if (error || !data) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center p-8 rounded-2xl border max-w-sm" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
        <div className="text-4xl mb-4">📚</div>
        <div className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
          {isUr ? "جلد آ رہا ہے" : "Coming Soon"}
        </div>
        <div className={`text-sm${isUr ? " urdu" : ""}`} style={{ color: "var(--text-muted)" }}>
          {isUr
            ? "یہ باب تیار کیا جا رہا ہے۔ ابھی صرف باب 1 دستیاب ہے۔"
            : "This chapter is being prepared. Only Chapter 1 is available right now."}
        </div>
      </div>
    </div>
  );

  const ch = data.chapter;

  return (
    <div className="flex-1 flex flex-col overflow-hidden min-w-0" dir={isUr ? "rtl" : "ltr"}>

      {/* Chapter header */}
      <div
        className="px-8 py-4 border-b shrink-0"
        style={{
          background: "linear-gradient(to right, rgba(0,212,170,0.05), rgba(77,138,240,0.05), transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-start justify-between">
          <div className="flex space-x-3 items-center">
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-xs font-semibold uppercase tracking-widest px-2 py-0.5 rounded${isUr ? " urdu" : ""}`}
                style={{ background: "rgba(0,212,170,0.15)", color: "var(--accent-teal)" }}
              >
                {isUr
                  ? `گریڈ ${ch.grade} • یونٹ ${ch.unit_number}`
                  : `Grade ${ch.grade} • Unit ${ch.unit_number}`}
              </span>
            </div>
            <h1
              className={`text-xl font-bold${isUr ? " urdu" : ""}`}
            // style={{
            //   background: "linear-gradient(135deg, #e8edf5, #a0b3cc)",
            //   WebkitBackgroundClip: "text",
            //   WebkitTextFillColor: "transparent",
            //   backgroundClip: "text",
            // }}
            >
              {isUr ? ch.title.ur : ch.title.en}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <span>📋</span>
            <span className={isUr ? "urdu" : ""}>
              {isUr
                ? `${ch.exercises?.length || 0} مشقیں`
                : `${ch.exercises?.length || 0} exercises`}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 px-6 py-2 border-b overflow-x-auto shrink-0"
        style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all${isUr ? " urdu" : ""}`}
            style={{
              background: activeTab === tab.id ? "rgba(0,212,170,0.12)" : "transparent",
              color: activeTab === tab.id ? "var(--accent-teal)" : "var(--text-muted)",
              border: "1px solid",
              borderColor: activeTab === tab.id ? "rgba(0,212,170,0.35)" : "transparent",
            }}
          >
            <span>{tab.icon}</span>
            <span>{isUr ? tab.ur : tab.en}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-8 py-8">
          {activeTab === "intro" && <IntroSection data={ch} lang={lang} />}
          {activeTab === "history" && <HistorySection data={ch} lang={lang} />}
          {activeTab === "topics" && <TopicsSection data={ch} lang={lang} />}
          {activeTab === "applications" && <ApplicationsSection data={ch} lang={lang} />}
          {activeTab === "exercises" && <ExercisesSection data={ch} lang={lang} />}
          {activeTab === "definitions" && <DefinitionsSection data={ch} lang={lang} />}
          {activeTab === "faqs" && <FaqsSection data={ch} lang={lang} />}
          {activeTab === "revision" && <RevisionSection data={ch} lang={lang} />}
          {activeTab === "resources" && <ResourcesSection data={ch} lang={lang} />}
        </div>
      </div>
    </div>
  );
}
"use client";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

export default function IntroSection({ data, lang }: Props) {
  const isUr = lang === "ur";

  return (
    <div className="space-y-8 fade-in" dir={isUr ? "rtl" : "ltr"}>

      {/* Introduction text */}
      <div className="rounded-2xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 rounded-full" style={{ background: "linear-gradient(to bottom, var(--accent-teal), var(--accent-blue))" }} />
          <h2
            className={`text-lg font-semibold${isUr ? " urdu" : ""}`}
            style={{ color: "var(--text-primary)" }}
          >
            {isUr ? "تعارف" : "Introduction"}
          </h2>
        </div>
        <p
          className={`leading-relaxed text-sm${isUr ? " urdu" : ""}`}
          style={{ color: "var(--text-secondary)" }}
        >
          {isUr ? data.intro.ur : data.intro.en}
        </p>
      </div>

      {/* Learning Outcomes */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">🎯</span>
          <h2
            className={`text-lg font-semibold${isUr ? " urdu" : ""}`}
            style={{ color: "var(--text-primary)" }}
          >
            {isUr ? "سیکھنے کے نتائج" : "Learning Outcomes"}
          </h2>
        </div>
        <div className="space-y-3">
          {data.intro.learning_outcomes.map((outcome, i) => (
            <div
              key={i}
              className="flex gap-4 p-4 rounded-xl"
              dir={isUr ? "rtl" : "ltr"}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                style={{ background: "rgba(0,212,170,0.15)", color: "var(--accent-teal)" }}
              >
                {i + 1}
              </div>
              <p
                className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`}
                style={{ color: "var(--text-secondary)" }}
              >
                {isUr ? outcome.ur : outcome.en}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Chapter stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { en: "Topics", ur: "عنوانات", value: data.topics?.length || 0, icon: "📐", color: "var(--accent-teal)" },
          { en: "Applications", ur: "استعمالات", value: data.applications?.subtopics?.length || 0, icon: "🌍", color: "var(--accent-blue)" },
          { en: "Exercises", ur: "مشقیں", value: data.exercises?.length || 0, icon: "✏️", color: "var(--accent-purple)" },
        ].map((stat) => (
          <div
            key={stat.en}
            className="p-4 rounded-2xl text-center"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
            <div
              className={`text-xs mt-1${isUr ? " urdu" : ""}`}
              style={{ color: "var(--text-muted)" }}
            >
              {isUr ? stat.ur : stat.en}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
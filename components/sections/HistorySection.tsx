"use client";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

const CIVI_COLORS = ["#00d4aa", "#4d8af0", "#8b5cf6", "#f59e0b", "#f43f5e", "#10b981"];

export default function HistorySection({ data, lang }: Props) {
  const isUr = lang === "ur";
  const { history } = data;

  return (
    <div className="space-y-8 fade-in" dir={isUr ? "rtl" : "ltr"}>

      {/* Summary card */}
      <div className="rounded-2xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🏛️</span>
          <h2
            className={`text-lg font-semibold${isUr ? " urdu" : ""}`}
            style={{ color: "var(--text-primary)" }}
          >
            {isUr ? "اعداد کی تاریخ" : "History of Numbers"}
          </h2>
        </div>
        <p
          className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`}
          style={{ color: "var(--text-secondary)" }}
        >
          {isUr ? history.summary.ur : history.summary.en}
        </p>
      </div>

      {/* Timeline */}
      <div>
        <h3
          className={`text-base font-semibold mb-5${isUr ? " urdu" : ""}`}
          style={{ color: "var(--text-primary)" }}
        >
          📅 {isUr ? "تہذیبوں کی ترتیب" : "Civilizations Timeline"}
        </h3>
        <div className="relative">
          {/* Vertical line */}
          {/* <div
            className={`absolute top-0 bottom-0 w-0.5 ${isUr ? "right-6" : "left-6"}`}
            style={{ background: "linear-gradient(to bottom, var(--accent-teal), var(--accent-blue), var(--accent-purple))" }}
          /> */}

          <div className="space-y-3"
          // className={`space-y-6 ${isUr ? "pr-16" : "pl-16"}`}
          >
            {history.timeline.map((entry, i) => {
              const color = CIVI_COLORS[i % CIVI_COLORS.length];
              return (
                <div key={i} className="relative">
                  {/* Dot */}
                  {/* <div
                    className={`absolute top-4 w-4 h-4 rounded-full border-2 flex items-center justify-center ${isUr ? "-right-10" : "-left-12"}`}
                    style={{ background: "var(--bg-primary)", borderColor: color, boxShadow: `0 0 8px ${color}55` }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                  </div> */}

                  <div
                    className="p-5 rounded-xl"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
                  >
                    {/* Period badge + civilization */}
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-xs font-mono px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: `${color}18`, color, border: `1px solid ${color}33` }}
                      >
                        {entry.period}
                      </span>
                      <span
                        className={`font-bold text-base${isUr ? " urdu" : ""}`}
                        style={{ color: "var(--text-primary)" }}
                      >
                        {isUr ? entry.civilization.ur : entry.civilization.en}
                      </span>
                    </div>

                    {/* Contribution */}
                    <p
                      className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`}
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {isUr ? entry.contribution.ur : entry.contribution.en}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
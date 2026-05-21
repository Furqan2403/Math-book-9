"use client";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

const COLORS = [
  "var(--accent-teal)", "var(--accent-blue)", "var(--accent-purple)",
  "var(--accent-amber)", "#10b981", "#06b6d4", "#ec4899",
];

export default function RevisionSection({ data, lang }: Props) {
  const isUrdu = lang === "ur";
  const points = data.quick_revision?.points || [];

  return (
    <div className="space-y-6 fade-in" dir={isUrdu ? "rtl" : "ltr"}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">⚡</span>
        <h2
          className={`text-lg font-semibold ${isUrdu ? "urdu" : ""}`}
          style={{ color: "var(--text-primary)" }}
        >
          {isUrdu ? "فوری مراجعت" : "Quick Revision"}
        </h2>
        <span
          className="text-xs px-2 py-0.5 rounded-full ml-auto"
          style={{ background: "rgba(245,158,11,0.15)", color: "var(--accent-amber)" }}
        >
          {points.length} {isUrdu ? "اہم نکات" : "key points"}
        </span>
      </div>

      <div
        className={`p-4 rounded-2xl text-sm ${isUrdu ? "urdu" : ""}`}
        style={{
          background: "rgba(245,158,11,0.06)",
          border: "1px solid rgba(245,158,11,0.2)",
          color: "var(--accent-amber)",
        }}
      >
        {isUrdu
          ? "💡 یہ سب سے اہم فارمولے اور حقائق ہیں۔ امتحان سے پہلے انہیں ضرور دہرائیں!"
          : "💡 These are the most important formulas and facts. Review them before your exam!"}
      </div>

      <div className="grid gap-3">
        {points.map((point, i) => {
          const color = COLORS[i % COLORS.length];
          return (
            <div
              key={i}
              className="flex gap-4 p-4 rounded-2xl"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderLeft: isUrdu ? undefined : `3px solid ${color}`,
                borderRight: isUrdu ? `3px solid ${color}` : undefined,
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: `${color}18`, color }}
              >
                {i + 1}
              </div>
              <div className="flex-1">
                <div
                  className={`text-sm ${isUrdu ? "urdu" : ""}`}
                  style={{ color: "var(--text-secondary)" }}
                >
                  {isUrdu ? point.ur : point.en}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Formula Sheet */}
      <div
        className="rounded-2xl p-5"
        style={{ background: "rgba(0,212,170,0.04)", border: "1px solid rgba(0,212,170,0.15)" }}
      >
        <div
          className={`text-xs font-semibold mb-3 ${isUrdu ? "urdu" : ""}`}
          style={{ color: "var(--accent-teal)" }}
        >
          {isUrdu ? "📋 امتحانی فارمولہ شیٹ" : "📋 EXAM FORMULA SHEET"}
        </div>
        <div className="space-y-1.5">
          {["R = Q ∪ Q'", "K = °C + 273", "°C = (5/9)(°F − 32)", "°F = (9°C/5) + 32",
            "Profit = SP − CP", "Loss = CP − SP", "aᵐ · aⁿ = a^(m+n)",
            "Rate = (Profit × 100)/(Time × Principal)"].map((f, i) => (
              <div key={i} className="flex items-center gap-2">
                <span style={{ color: "var(--accent-teal)", fontSize: 10 }}>◆</span>
                <code className="text-xs font-mono" style={{ color: "#7dd3fc" }}>{f}</code>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
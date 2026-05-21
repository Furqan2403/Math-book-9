/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import katex from "katex";
import "katex/dist/katex.min.css";
import { useState } from "react";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

export default function TopicsSection({ data, lang }: Props) {
  const isUr = lang === "ur";
  const [expanded, setExpanded] = useState<string | null>(data.topics?.[0]?.id || null);

  return (
    <div className="space-y-3 fade-in" dir={isUr ? "rtl" : "ltr"}>
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xl">📐</span>
        <h2 className={`text-lg font-semibold${isUr ? " urdu" : ""}`} style={{ color: "var(--text-primary)" }}>
          {isUr ? "باب کے موضوعات" : "Chapter Topics"}
        </h2>
      </div>

      {data.topics?.map((topic) => {
        const isOpen = expanded === topic.id;
        return (
          <div
            key={topic.id}
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--bg-card)",
              border: `1px solid ${isOpen ? "rgba(0,212,170,0.3)" : "var(--border)"}`,
            }}
          >
            {/* Header */}
            <button
              className="w-full flex items-center gap-4 p-5"
              style={{ textAlign: isUr ? "right" : "left" }}
              onClick={() => setExpanded(isOpen ? null : topic.id)}
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                style={{
                  background: isOpen ? "rgba(0,212,170,0.15)" : "rgba(255,255,255,0.04)",
                  color: isOpen ? "var(--accent-teal)" : "var(--text-muted)",
                  border: `1px solid ${isOpen ? "rgba(0,212,170,0.3)" : "transparent"}`,
                }}
              >
                {topic.section}
              </span>
              <span className="flex-1 min-w-0">
                <span
                  className={`block font-semibold text-sm${isUr ? " urdu" : ""}`}
                  style={{ color: isOpen ? "var(--text-primary)" : "var(--text-secondary)" }}
                >
                  {isUr ? topic.title.ur : topic.title.en}
                </span>
              </span>
              <svg
                width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Content */}
            {isOpen && (
              <div className="px-5 pb-6 space-y-5 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                <div className="pt-4">
                  <p className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`} style={{ color: "var(--text-secondary)" }}>
                    {isUr ? topic.explanation.ur : topic.explanation.en}
                  </p>
                </div>

                {/* Key Points */}
                {topic.key_points && topic.key_points.length > 0 && (
                  <div style={{ textAlign: isUr ? "right" : "left", direction: isUr ? "rtl" : "ltr" }}>
                    <div className={`text-xs font-semibold uppercase tracking-wider mb-3${isUr ? " urdu" : ""}`} style={{ color: "var(--accent-teal)" }}>
                      {isUr ? "اہم نکات" : "Key Points"}
                    </div>
                    <ul className="space-y-2">
                      {topic.key_points.map((kp, ki) => (
                        <li
                          key={ki}
                          className="flex gap-2 text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {/* اردو میں آئیکن کا رخ بدلنے کے لیے transform استعمال کیا ہے */}
                          <span style={{ color: "var(--accent-teal)", flexShrink: 0, marginTop: 2, transform: isUr ? "rotate(180deg)" : "none" }}>▸</span>
                          <span className={isUr ? "urdu" : ""}>{isUr ? kp.ur : kp.en}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Properties */}
                {topic.properties && (
                  <PropertiesDisplay properties={topic.properties} lang={lang} />
                )}

                {/* Laws */}
                {(topic as any).laws && (
                  <LawsDisplay laws={(topic as any).laws} lang={lang} />
                )}

                {/* Notes */}
                {(topic as any).notes && (topic as any).notes.length > 0 && (
                  <div className="rounded-xl p-4 space-y-2"
                    style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)" }}>
                    <div className={`text-xs font-semibold mb-2${isUr ? " urdu" : ""}`} style={{ color: "var(--accent-amber)" }}>
                      📌 {isUr ? "نوٹس" : "Notes"}
                    </div>
                    {(topic as any).notes.map((note: any, ni: number) => (
                      <div
                        key={ni}
                        className="text-xs flex gap-2"
                        style={{ color: "var(--text-secondary)", flexDirection: isUr ? "row-reverse" : "row" }}
                      >
                        <span style={{ color: "var(--accent-amber)", flexShrink: 0 }}>•</span>
                        <span className={isUr ? "urdu" : ""}>{isUr ? note.ur : note.en}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Examples */}
                {topic.textbook_example && (
                  <ExampleBox example={topic.textbook_example} label="Example" lang={lang} />
                )}
                {topic.textbook_example_2 && (
                  <ExampleBox example={topic.textbook_example_2} label="Example" lang={lang} />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function PropertiesDisplay({ properties, lang }: { properties: any; lang: string }) {
  const isUr = lang === "ur";
  const groups = [
    { key: "additive", label: { en: "Additive Properties", ur: "جمعی خصوصیات" }, color: "#00d4aa" },
    { key: "multiplicative", label: { en: "Multiplicative Properties", ur: "ضربی خصوصیات" }, color: "#4d8af0" },
    { key: "distributive", label: { en: "Distributive Properties", ur: "تقسیمی خصوصیات" }, color: "#f59e0b" },
    { key: "equality", label: { en: "Equality Properties", ur: "مساواتی خصوصیات" }, color: "#a78bfa" },
    { key: "order", label: { en: "Order Properties", ur: "ترتیبی خصوصیات" }, color: "#f472b6" },
  ];

  return (
    <div className="space-y-4">
      {groups.map(({ key, label, color }) => {
        const props = properties[key];
        if (!props || !Array.isArray(props) || props.length === 0) return null;
        const hasExample = props.some((p: any) => p.example);

        return (
          <div key={key}>
            <div className={`text-xs font-semibold mb-2${isUr ? " urdu" : ""}`} style={{ color }}>
              {isUr ? label.ur : label.en}
            </div>
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                    <th className={`p-2.5 font-medium${isUr ? " text-right urdu" : " text-left"}`} style={{ color: "var(--text-muted)" }}>
                      {isUr ? "خصوصیت" : "Property"}
                    </th>
                    <th className={`p-2.5 font-medium${isUr ? " text-right urdu" : " text-left"}`} style={{ color: "var(--text-muted)" }}>
                      {isUr ? "فارمولا" : "Formula"}
                    </th>
                    {hasExample && (
                      <th className={`p-2.5 font-medium${isUr ? " text-right urdu" : " text-left"}`} style={{ color: "var(--text-muted)" }}>
                        {isUr ? "مثال" : "Example"}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {props.map((p: any, i: number) => (
                    <tr
                      key={i}
                      style={{
                        borderTop: "1px solid rgba(255,255,255,0.04)",
                        background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                      }}
                    >
                      <td className={`p-2.5 font-medium${isUr ? " text-right urdu" : ""}`} style={{ color: "var(--text-secondary)" }}>
                        {isUr ? p.name?.ur : p.name?.en}
                      </td>
                      <td className={`p-2.5 font-mono${isUr ? " text-right" : ""}`} style={{ color: "#7dd3fc", fontSize: "0.75rem" }}>
                        {p.formula}
                      </td>
                      {hasExample && (
                        <td className={`p-2.5${isUr ? " text-right" : ""}`} style={{ color: "var(--text-muted)" }}>
                          {p.example ?? "—"}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LawsDisplay({ laws, lang }: { laws: any; lang: string }) {
  const isUr = lang === "ur";
  const sections = [
    { key: "radical", label: { en: "Laws of Radicals", ur: "ریڈیکل کے قوانین" }, color: "#00d4aa" },
    { key: "indices", label: { en: "Laws of Indices", ur: "اشاریوں کے قوانین" }, color: "#4d8af0" },
  ];

  return (
    <div className="space-y-4">
      {sections.map(({ key, label, color }) => {
        const items = laws[key];
        if (!items || !Array.isArray(items) || items.length === 0) return null;
        return (
          <div key={key}>
            <div className={`text-xs font-semibold mb-2${isUr ? " urdu" : ""}`} style={{ color }}>
              {isUr ? label.ur : label.en}
            </div>
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <table className="w-full text-xs">
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.04)" }}>
                    <th className={`p-2.5 font-medium${isUr ? " text-right urdu" : " text-left"}`} style={{ color: "var(--text-muted)" }}>
                      {isUr ? "قانون" : "Law"}
                    </th>
                    <th className={`p-2.5 font-medium${isUr ? " text-right urdu" : " text-left"}`} style={{ color: "var(--text-muted)" }}>
                      {isUr ? "نوٹ" : "Note"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item: any, i: number) => (
                    <tr key={i} style={{
                      borderTop: "1px solid rgba(255,255,255,0.04)",
                      background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)"
                    }}>
                      <td className={`p-2.5 font-mono${isUr ? " text-right" : ""}`} style={{ color: "#7dd3fc", fontSize: "0.75rem" }}>
                        {item.law}
                      </td>
                      <td className={`p-2.5${isUr ? " text-right urdu" : ""}`} style={{ color: "var(--text-muted)" }}>
                        {isUr ? item.note_ur : item.note_en}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
function renderMath(text: string, isUr: boolean = false) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span dir={isUr ? "rtl" : "ltr"} style={{ unicodeBidi: "isolate" }}>
      {parts.map((part, i) => {
        if (part.startsWith("$") && part.endsWith("$")) {
          const latex = part.slice(1, -1);
          const html = katex.renderToString(latex, { throwOnError: false });
          return (
            <span
              key={i}
              dir="ltr"
              style={{ display: "inline-block", unicodeBidi: "isolate", margin: "0 2px" }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span key={i} dir={isUr ? "rtl" : "ltr"} style={{ unicodeBidi: "isolate" }}>
            {part}
          </span>
        );
      })}
    </span>
  );
}

function ExampleBox({ example, label, lang }: { example: any; label: string; lang: string }) {
  const isUr = lang === "ur";
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(77,138,240,0.25)" }}>
      <div className="px-4 py-2 flex items-center gap-2" style={{ background: "rgba(77,138,240,0.1)" }}>
        <span className={`text-xs font-semibold${isUr ? " urdu" : ""}`} style={{ color: "var(--accent-blue)" }}>
          📝 {example.number || label}
        </span>
      </div>
      <div className="p-4 space-y-3">
        <div
          className={`text-sm font-medium${isUr ? " urdu" : ""}`}
          style={{ color: "var(--text-primary)" }}
          dir={isUr ? "rtl" : "ltr"}
        >
          {renderMath(isUr ? example.problem?.ur : example.problem?.en, isUr)}
        </div>
        {example.hint && (
          <div
            className={`text-xs p-2.5 rounded-lg${isUr ? " urdu" : ""}`}
            style={{ background: "rgba(245,158,11,0.08)", color: "var(--accent-amber)", border: "1px solid rgba(245,158,11,0.2)" }}
            dir={isUr ? "rtl" : "ltr"}
          >
            💡 {renderMath(isUr ? example.hint.ur : example.hint.en, isUr)}
          </div>
        )}
        {example.steps?.map((step: any, i: number) => (
          <div
            key={i}
            className="flex gap-3"
            dir={isUr ? "rtl" : "ltr"}
            style={{ flexDirection: isUr ? "row-reverse" : "row" }}
          >
            <div
              className={`text-sm flex-1${isUr ? " urdu" : ""}`}
              style={{ color: "var(--text-secondary)" }}
            >
              {renderMath(isUr ? (step.ur || step) : (step.en || step), isUr)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
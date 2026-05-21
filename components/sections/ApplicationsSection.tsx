/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { Chapter } from "@/types/chapter";

interface Props { data: Chapter; lang: "en" | "ur"; }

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

export default function ApplicationsSection({ data, lang }: Props) {
  const isUr = lang === "ur";
  const { applications } = data;
  const [expanded, setExpanded] = useState<string | null>(applications.subtopics?.[0]?.id || null);

  return (
    <div className="space-y-6 fade-in" dir={isUr ? "rtl" : "ltr"}>

      {/* Header */}
      <div className="rounded-2xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🌍</span>
          <h2 className={`text-lg font-semibold${isUr ? " urdu" : ""}`} style={{ color: "var(--text-primary)" }}>
            {renderMath(isUr ? applications.title.ur : applications.title.en, isUr)}
          </h2>
        </div>
        <p className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`} style={{ color: "var(--text-secondary)" }}>
          {renderMath(isUr ? applications.overview.ur : applications.overview.en, isUr)}
        </p>
      </div>

      {/* Fields grid */}
      <div>
        <div className={`text-xs font-semibold uppercase tracking-widest mb-3${isUr ? " urdu" : ""}`} style={{ color: "var(--text-muted)" }}>
          {isUr ? "استعمال کے شعبے" : "Fields of Application"}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {applications.fields.map((f, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 p-3 rounded-xl text-xs ${isUr ? "urdu" : ""}`}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
                direction: isUr ? "rtl" : "ltr",
                textAlign: isUr ? "right" : "left"
              }}
            >
              <span style={{
                color: "var(--accent-teal)",
                flexShrink: 0,
                transform: isUr ? "rotate(180deg)" : "none",
                position: isUr ? "relative" : "static",
                top: isUr ? "6px" : "0px"
              }}>
                ▸
              </span>
              <span>{renderMath(isUr ? f.ur : f.en, isUr)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtopics */}
      <div className="space-y-3">
        <div className={`text-sm font-semibold${isUr ? " urdu" : ""}`} style={{ color: "var(--text-primary)" }}>
          {isUr ? "تفصیلی استعمالات" : "Detailed Applications"}
        </div>

        {applications.subtopics.map((sub) => {
          const isOpen = expanded === sub.id;
          return (
            <div
              key={sub.id}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: `1px solid ${isOpen ? "rgba(77,138,240,0.35)" : "var(--border)"}`,
              }}
            >
              {/* Toggle button */}
              <button
                className={`w-full flex items-center gap-4 p-5${isUr ? " flex-row-reverse" : ""}`}
                onClick={() => setExpanded(isOpen ? null : sub.id)}
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                  style={{
                    background: isOpen ? "rgba(77,138,240,0.15)" : "rgba(255,255,255,0.04)",
                    color: isOpen ? "var(--accent-blue)" : "var(--text-muted)",
                  }}
                >
                  {sub.section}
                </span>
                <span className="flex-1">
                  <span className={`block font-semibold text-sm${isUr ? " urdu text-right" : " text-left"}`} style={{ color: "var(--text-primary)" }}>
                    {renderMath(isUr ? sub.title.ur : sub.title.en, isUr)}
                  </span>
                </span>
                <svg
                  width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded content */}
              {isOpen && (
                <div className="px-5 pb-6 space-y-5 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>

                  {/* Explanation */}
                  <p className={`pt-4 text-sm leading-relaxed${isUr ? " urdu" : ""}`} style={{ color: "var(--text-secondary)" }}>
                    {renderMath(isUr ? sub.explanation.ur : sub.explanation.en, isUr)}
                  </p>

                  {/* Formulas */}
                  {sub.formulas?.length > 0 && (
                    <div>
                      <div
                        className={`text-xs font-semibold mb-2 ${isUr ? "urdu" : ""}`}
                        style={{ color: "var(--accent-blue)", textAlign: isUr ? "right" : "left" }}
                      >
                        {isUr ? "فارمولے" : "Formulas"}
                      </div>
                      <div className="space-y-2">
                        {sub.formulas.map((f, fi) => (
                          <div
                            key={fi}
                            className="flex items-center gap-3 p-3 rounded-xl"
                            style={{
                              background: "rgba(77,138,240,0.06)",
                              border: "1px solid rgba(77,138,240,0.2)",
                              direction: isUr ? "rtl" : "ltr"
                            }}
                          >
                            <span
                              className={isUr ? "urdu text-sm font-semibold" : "font-mono text-sm font-semibold"}
                              style={{ color: "#7dd3fc" }}
                            >
                              {renderMath(isUr ? (f as any).expression_ur : (f as any).expression_en, isUr)}
                            </span>
                            <span
                              className={`text-xs ${isUr ? "urdu" : ""} ${isUr ? "mr-auto" : "ml-auto"}`}
                              style={{ color: "var(--text-muted)" }}
                            >
                              {renderMath(isUr ? f.note_ur : f.note_en, isUr)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Example */}
                  {sub.example && (
                    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(16,185,129,0.25)" }}>
                      <div className="px-4 py-2" style={{ background: "rgba(16,185,129,0.1)" }}>
                        <span className={`text-xs font-semibold${isUr ? " urdu" : ""}`} style={{ color: "#10b981" }}>
                          📌 {isUr ? "حل شدہ مثال" : "Worked Example"}
                        </span>
                      </div>
                      <div className="p-4 space-y-3">
                        <div
                          className={`text-sm font-medium${isUr ? " urdu" : ""}`}
                          style={{ color: "var(--text-primary)" }}
                          dir={isUr ? "rtl" : "ltr"}
                        >
                          {renderMath(isUr ? sub.example.problem.ur : sub.example.problem.en, isUr)}
                        </div>
                        {sub.example.steps.map((step, si) => (
                          <div
                            key={si}
                            className={`flex gap-3 items-start${isUr ? " flex-row-reverse" : ""}`}
                          >
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                              style={{ background: "rgba(0,212,170,0.15)", color: "var(--accent-teal)" }}
                            >
                              {si + 1}
                            </div>
                            <div
                              className={`text-sm flex-1${isUr ? " urdu" : ""}`}
                              style={{ color: "var(--text-secondary)" }}
                              dir={isUr ? "rtl" : "ltr"}
                            >
                              {renderMath(isUr ? step.ur : step.en, isUr)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
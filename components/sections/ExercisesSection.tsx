/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { Chapter, ReviewExercise } from "@/types/chapter";
import MathText from "../MathText";

interface Props {
  data: Chapter;
  lang: "en" | "ur";
}

function StepsList({ steps, lang }: { steps: any[]; lang: "en" | "ur" }) {
  return (
    <div className="space-y-2">
      {steps.map((step: any, si: number) => (
        <div
          key={si}
          className="rounded-xl p-3"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}
        >
          <div className="flex gap-3">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
              style={{ background: "rgba(0,212,170,0.15)", color: "var(--accent-teal)" }}
            >
              {si + 1}
            </div>
            <div className="flex-1">
              <MathText
                text={lang === "ur" ? step.step.ur : step.step.en}
                className={`text-sm font-medium ${lang === "ur" ? "urdu" : ""}`}
                style={{ color: "var(--text-primary)" }}
              />
              <MathText
                text={lang === "ur" ? step.reason.ur : step.reason.en}
                className={`text-xs mt-1.5 pl-2 border-l-2 ${lang === "ur" ? "urdu" : ""}`}
                style={{ color: "var(--text-muted)", borderColor: "rgba(0,212,170,0.35)" }}
              />
              {step.deep_reasoning && (
                <MathText
                  text={`💡 ${lang === "ur" ? step.deep_reasoning.ur : step.deep_reasoning.en}`}
                  className={`text-xs mt-2 pl-2 border-l-2 italic ${lang === "ur" ? "urdu" : ""}`}
                  style={{ color: "var(--text-muted)", borderColor: "rgba(168,85,247,0.4)" }}
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Part accordion (second level) ────────────────────────────────────────────
function PartAccordion({ part, lang }: { part: any; pi?: number; lang: "en" | "ur" }) {
  const [open, setOpen] = useState(false);
  const isUrdu = lang === "ur";

  const partLabel = part.part ?? "";

  const resolveText = (val: any) => {
    if (!val) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") return isUrdu ? (val.ur ?? val.en ?? "") : (val.en ?? val.ur ?? "");
    return String(val);
  };

  // FIX 1: Support all field names JSON mein ho sakti hain
  const partText =
    resolveText(part.number) ||
    resolveText(part.expression) ||
    resolveText(part.between) ||
    resolveText(part.title) ||
    resolveText(part.option) ||
    "";

  // const showAnswerBadge = !!part.answer && !open && !!partText;

  return (
    <div
      className="rounded-xl overflow-hidden transition-all"
      style={{ border: `1px solid ${open ? "rgba(77,138,240,0.35)" : "var(--border)"}` }}
    >
      {/* Part header */}
      <div
        className="flex items-center gap-2 px-3 py-2.5 cursor-pointer"
        style={{ background: "var(--bg-card)" }}
        onClick={() => setOpen((v) => !v)}
      >
        {partLabel && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded shrink-0"
            style={{ background: "rgba(77,138,240,0.12)", color: "var(--accent-blue)" }}
          >
            {partLabel}
          </span>
        )}

        {partText && (
          <div
            className="flex-1 min-w-0"
            style={{ direction: isUrdu ? "rtl" : "ltr", textAlign: isUrdu ? "right" : "left" }}
          >
            <MathText
              text={partText}
              className={`text-sm ${lang === "ur" ? "urdu" : ""}`}
              style={{ color: "var(--text-primary)", wordBreak: "break-word" }}
            />
          </div>
        )}

        {/* FIX 3: Answer badge sirf tab show ho jab partText ho aur dropdown band ho */}
        {/* {showAnswerBadge && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded shrink-0"
            style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}
          >
            ✓ <MathText text={part.answer} />
          </span>
        )} */}

        <div className="shrink-0">
          <svg
            width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            style={{ color: "var(--text-muted)", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Solution — sirf open hone par */}
      {open && (
        <div
          className="px-3 pb-3 pt-2 border-t"
          style={{ borderColor: "rgba(0,212,170,0.15)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-teal)" }}>
            ✅ Solution
          </div>
          {/* {part.answer && (
            <div
              className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded mb-3"
              style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}
            >
              ✓ <MathText text={part.answer} />
            </div>
          )} */}
          <StepsList steps={part.steps || []} lang={lang} />
        </div>
      )}
    </div>
  );
}

// ─── Flatten exercises ─────────────────────────────────────────────────────────
function flattenExercises(rawExercises: any[], reviewExercise?: ReviewExercise) {
  const flat: any[] = [];
  let id = 1;

  for (const ex of rawExercises) {
    for (const q of ex.questions || []) {
      const validParts = (q.parts || []).filter(
        (p: any) => Array.isArray(p.steps) && p.steps.length > 0
      );

      flat.push({
        id: id++,
        type: "exercise",
        exerciseKey: ex.exercise,
        label: `Ex ${ex.exercise} | Q${q.q_no}`,
        question: {
          en: q.problem?.en ?? (typeof q.problem === "string" ? q.problem : ""),
          ur: q.problem?.ur ?? q.problem?.en ?? (typeof q.problem === "string" ? q.problem : ""),
        },
        parts: validParts,
        // Single part ho toh uske steps upar le aao, warna q.steps
        steps: validParts.length === 1 ? validParts[0].steps : (q.steps || []),
        answer: validParts.length === 1
          ? (validParts[0].answer || q.answer || null)
          : (q.answer || null),
      });
    }
  }

  if (reviewExercise) {
    for (const q of reviewExercise.questions || []) {
      const validParts = (q.parts || []).filter(
        (p: any) => Array.isArray(p.steps) && p.steps.length > 0
      );

      flat.push({
        id: id++,
        type: "review",
        exerciseKey: "review",
        label: `${reviewExercise.exercise} | Q${q.q_no}`,
        question: {
          en: q.problem?.en ?? (typeof q.problem === "string" ? q.problem : ""),
          ur: q.problem?.ur ?? q.problem?.en ?? (typeof q.problem === "string" ? q.problem : ""),
        },
        parts: validParts,
        steps: validParts.length === 1 ? validParts[0].steps : (q.steps || []),
        answer: validParts.length === 1
          ? (validParts[0].answer || q.answer || null)
          : (q.answer || null),
      });
    }
  }

  return flat;
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function ExercisesSection({ data, lang }: Props) {
  const L = lang;

  const [openQuestions, setOpenQuestions] = useState<Set<number>>(new Set());
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>("");

  const exercises = flattenExercises(
    (data as any).exercises || [],
    (data as any).review_exercise
  );

  const rawExercises: any[] = (data as any).exercises || [];
  const hasReview = !!((data as any).review_exercise?.questions?.length);

  const tabs = [
    ...rawExercises.map((ex: any) => ({
      key: ex.exercise,
      label: L === "ur" ? `مشق ${ex.exercise}` : `Ex ${ex.exercise}`,
      icon: "📝",
      count: exercises.filter((e) => e.exerciseKey === ex.exercise).length,
    })),
    ...(hasReview
      ? [{ key: "review", label: L === "ur" ? "جائزہ مشق" : "Review", icon: "🔁", count: exercises.filter((e) => e.type === "review").length }]
      : []),
  ];

  const currentTab = activeTab || tabs[0]?.key || "";

  const filteredExercises = exercises.filter((ex) => {
    const matchSearch =
      ex.question?.en?.toLowerCase().includes(search.toLowerCase()) ||
      ex.question?.ur?.includes(search) ||
      ex.label?.toLowerCase().includes(search.toLowerCase());
    const matchTab = ex.exerciseKey === currentTab;
    return matchSearch && matchTab;
  });

  const toggleQuestion = (id: number) => {
    setOpenQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setOpenQuestions(new Set(filteredExercises.map((e) => e.id)));
  const collapseAll = () => setOpenQuestions(new Set());

  return (
    <div className="space-y-6 fade-in">

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            <span className="text-sm">✏️</span> {L === "en" ? "Exercises" : "مشقیں"}
          </h2>
          {/* <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            {exercises.filter((e) => e.type === "exercise").length} exercises •{" "}
            {exercises.filter((e) => e.type === "review").length} review
          </p> */}
        </div>
        <div className="flex gap-2">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 text-xs rounded-lg transition-all"
            style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.25)" }}
          >
            {L === "ur" ? "سب کھولیں" : "Expand All"}
          </button>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 text-xs rounded-lg transition-all"
            style={{ background: "rgba(244,63,94,0.1)", color: "var(--accent-rose)", border: "1px solid rgba(244,63,94,0.25)" }}
          >
            {L === "ur" ? "سب بند کریں" : "Collapse All"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.key;
          const isReview = tab.key === "review";
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all"
              style={{
                background: isActive ? (isReview ? "rgba(168,85,247,0.12)" : "rgba(0,212,170,0.12)") : "transparent",
                color: isActive ? (isReview ? "var(--accent-purple)" : "var(--accent-teal)") : "var(--text-muted)",
                border: "1px solid",
                borderColor: isActive ? (isReview ? "rgba(168,85,247,0.35)" : "rgba(0,212,170,0.35)") : "var(--border)",
              }}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              <span
                className="px-1 rounded text-xs"
                style={{ background: isActive ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)", color: "inherit" }}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <svg
          className={`absolute top-1/2 -translate-y-1/2 ${lang === "ur" ? "right-3" : "left-3"}`}
          width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          style={{ color: "var(--text-muted)" }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={lang === "ur" ? "تلاش کریں..." : "Search..."}
          dir={lang === "ur" ? "rtl" : "ltr"}
          className={`w-full ${lang === "ur" ? "pr-9 pl-4 text-right" : "pl-9 pr-4 text-left"} py-2.5 text-sm rounded-xl outline-none`}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
        />
      </div>

      {/* Exercise list */}
      <div className="space-y-3">
        {filteredExercises.map((ex) => {
          const isOpen = openQuestions.has(ex.id);
          const isReview = ex.type === "review";

          // FIX 1: Real parts woh hain jinke steps hon — empty/garbage parts ignore
          const realParts = ex.parts.filter((p: any) => p.steps?.length > 0 || p.parts?.length > 0);
          const hasParts = realParts.length > 1;

          return (
            <div
              key={ex.id}
              className="rounded-2xl overflow-hidden transition-all"
              style={{
                background: "var(--bg-card)",
                border: `1px solid ${isOpen ? "rgba(0,212,170,0.3)" : "var(--border)"}`,
              }}
            >
              {/* ── Question header ── */}
              <div
                className="flex gap-4 p-4 cursor-pointer"
                onClick={() => toggleQuestion(ex.id)}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                  style={{
                    background: isOpen ? "rgba(0,212,170,0.15)" : "rgba(255,255,255,0.05)",
                    color: isOpen ? "var(--accent-teal)" : "var(--text-muted)",
                  }}
                >
                  {ex.id}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className="text-xs px-2 py-0.5 rounded font-medium"
                      style={{
                        background: isReview ? "rgba(168,85,247,0.12)" : "rgba(77,138,240,0.12)",
                        color: isReview ? "var(--accent-purple)" : "var(--accent-blue)",
                      }}
                    >
                      {ex.label}
                    </span>
                    {hasParts && (
                      <span
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}
                      >
                        {realParts.length} {realParts.length === 1 ? "part" : "parts"}
                      </span>
                    )}
                  </div>

                  {/* FIX 2: Urdu question right aligned */}
                  <div
                    style={{
                      direction: L === "ur" ? "rtl" : "ltr",
                      textAlign: L === "ur" ? "right" : "left",
                    }}
                  >
                    <MathText
                      text={L === "ur" ? ex.question.ur : ex.question.en}
                      className={`text-sm ${lang === "ur" ? "urdu" : ""}`}
                      style={{
                        color: "var(--text-primary)",
                        wordBreak: "break-word",
                        overflowWrap: "break-word",
                        lineHeight: "1.6",
                      }}
                    />
                  </div>
                </div>

                <div className="shrink-0 pt-0.5">
                  <svg
                    width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* ── Expanded content ── */}
              {isOpen && (
                <div
                  className="px-4 pb-4 pt-1 border-t space-y-2"
                  style={{ borderColor: "rgba(0,212,170,0.15)" }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {hasParts ? (
                    // Parts wale questions
                    realParts.map((part: any, pi: number) => (
                      <PartAccordion key={pi} part={part} lang={L} />
                    ))
                  ) : (
                    // FIX 3: No parts — solution directly, answer sirf yahan
                    <div>
                      <div className="text-xs font-semibold mb-2" style={{ color: "var(--accent-teal)" }}>
                        ✅ Solution
                      </div>
                      {/* {ex.answer && (
                        <span
                          className="inline-block text-xs font-semibold px-2 py-0.5 rounded mb-3"
                          style={{ background: "rgba(16,185,129,0.12)", color: "#10b981" }}
                        >
                          ✓ {ex.answer}
                        </span>
                      )} */}
                      <StepsList steps={ex.steps || []} lang={L} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredExercises.length === 0 && (
          <div className="text-center py-12" style={{ color: "var(--text-muted)" }}>
            No exercises match your search.
          </div>
        )}
      </div>
    </div>
  );
}
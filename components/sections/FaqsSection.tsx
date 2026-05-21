/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { Chapter, Faq } from "@/types/chapter";

interface Props {
    data: Chapter;
    lang: "en" | "ur";
}

export default function FaqsSection({ data, lang }: Props) {
    const [search, setSearch] = useState("");
    const [revealed, setRevealed] = useState<Set<number>>(new Set());
    const faqs: Faq[] = (data as any).faqs || [];

    const filteredFaqs = faqs.filter((f) =>
        f.question.en.toLowerCase().includes(search.toLowerCase()) ||
        f.question.ur.includes(search)
    );

    const toggle = (id: number) => {
        setRevealed((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <div className="space-y-6 fade-in">

            {/* Header */}
            <div dir={lang === "ur" ? "rtl" : "ltr"}>
                <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                    ❓ {lang === "en" ? "FAQs" : "اکثر پوچھے گئے سوالات"}
                </h2>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                    {lang === "en" ? `${faqs.length} frequently asked questions` : `${faqs.length} سوالات`}
                </p>
            </div>

            {/* Search */}
            <div className="relative">
                <svg
                    className={`absolute ${lang === "ur" ? "right-3" : "left-3"} top-1/2 -translate-y-1/2`}
                    width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    style={{ color: "var(--text-muted)" }}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={lang === "en" ? "Search..." : "تلاش کریں..."}
                    dir={lang === "ur" ? "rtl" : "ltr"}
                    className="w-full py-2.5 text-sm rounded-xl outline-none"
                    style={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        color: "var(--text-primary)",
                        paddingLeft: lang === "ur" ? "1rem" : "2.25rem",
                        paddingRight: lang === "ur" ? "2.25rem" : "1rem",
                    }}
                />
            </div>

            {/* FAQs List */}
            <div className="space-y-3">
                {filteredFaqs.map((faq) => {
                    const isRevealed = revealed.has(faq.id);
                    const isUrdu = lang === "ur";
                    return (
                        <div key={faq.id}
                            className="rounded-2xl overflow-hidden cursor-pointer transition-all"
                            style={{
                                background: "var(--bg-card)",
                                border: `1px solid ${isRevealed ? "rgba(234,179,8,0.3)" : "var(--border)"}`,
                            }}
                            onClick={() => toggle(faq.id)}
                        >
                            {/* Question row — always: [number] [text] [chevron] but RTL flips to [chevron] [text] [number] */}
                            <div className="flex gap-4 p-4" dir={isUrdu ? "rtl" : "ltr"}>

                                {/* Number badge — in RTL dir this renders on the right automatically */}
                                <div
                                    className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                                    style={{
                                        background: isRevealed ? "rgba(234,179,8,0.15)" : "rgba(255,255,255,0.05)",
                                        color: isRevealed ? "#ca8a04" : "var(--text-muted)",
                                    }}
                                >
                                    {faq.id}
                                </div>

                                {/* Question text */}
                                <div className="flex-1 min-w-0">
                                    <div className="" style={{ color: "var(--text-primary)" }}>
                                        {isUrdu ? faq.question.ur : faq.question.en}
                                    </div>
                                </div>

                                {/* Chevron — in RTL dir this renders on the left automatically */}
                                <div className="shrink-0 pt-0.5">
                                    <svg
                                        width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        style={{
                                            color: "var(--text-muted)",
                                            transform: isRevealed ? "rotate(180deg)" : "none",
                                            transition: "transform 0.2s",
                                        }}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Answer dropdown */}
                            {isRevealed && (
                                <div
                                    className="px-4 pb-4 pt-1 border-t"
                                    style={{ borderColor: "rgba(234,179,8,0.15)" }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div
                                        className="text-xs font-semibold mb-2"
                                        style={{
                                            color: "#ca8a04",
                                            textAlign: isUrdu ? "right" : "left",
                                        }}
                                    >
                                        {isUrdu ? "جواب" : "Answer"}
                                    </div>
                                    <div
                                        className="leading-relaxed"
                                        style={{ color: "var(--text-secondary)" }}
                                        dir={isUrdu ? "rtl" : "ltr"}
                                    >
                                        {isUrdu ? faq.answer.ur : faq.answer.en}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}

                {filteredFaqs.length === 0 && (
                    <div className="text-center py-12" style={{ color: "var(--text-muted)" }}>
                        {lang === "en" ? "No FAQs match your search." : "کوئی نتیجہ نہیں ملا۔"}
                    </div>
                )}
            </div>
        </div>
    );
}
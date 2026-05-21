/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";
import { useState } from "react";
import { Chapter } from "@/types/chapter";

interface Props {
    data: Chapter;
    lang: "en" | "ur";
}

const CATEGORY_META: Record<string, { en: string; ur: string; icon: string }> = {
    number_types: { en: "Number Types", ur: "اعداد کی اقسام", icon: "🔢" },
    decimal_types: { en: "Decimal Types", ur: "ڈیسمل کی اقسام", icon: "📊" },
    properties: { en: "Properties", ur: "خصوصیات", icon: "⚙️" },
    equality_properties: { en: "Equality Properties", ur: "مساوات کی خصوصیات", icon: "⚖️" },
    surds_and_radicals: { en: "Surds & Radicals", ur: "سَردز اور ریڈیکلز", icon: "√" },
    representation: { en: "Representation", ur: "نمائندگی", icon: "📍" },
};

const PRIORITY_STYLE: Record<string, { label_en: string; label_ur: string; color: string; bg: string }> = {
    high: { label_en: "Very Important", label_ur: " بہت اہم", color: "var(--accent-teal)", bg: "rgba(0,212,170,0.10)" },
    medium: { label_en: "medium Important", label_ur: "اہم", color: "var(--accent-blue)", bg: "rgba(77,138,240,0.10)" },
};

export default function DefinitionsSection({ data, lang }: Props) {
    const isUr = lang === "ur";
    console.log(data.definations)
    const definitions = data.definations ?? [];

    // Group by category, preserving display order
    const CATEGORY_ORDER = [
        "number_types",
        "decimal_types",
        "properties",
        "equality_properties",
        "surds_and_radicals",
        "representation",
    ];

    const grouped = CATEGORY_ORDER.reduce<Record<string, typeof definitions>>(
        (acc, cat) => {
            const items = definitions.filter((d) => d.category === cat);
            if (items.length) acc[cat] = items;
            return acc;
        },
        {}
    );

    // Filter state
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [search, setSearch] = useState("");
    // Which cards are expanded (show explanation + example)
    const [expanded, setExpanded] = useState<Set<number>>(new Set());

    const toggle = (id: number) =>
        setExpanded((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });

    // Filtered list
    const filtered = definitions.filter((d) => {
        const matchCat = activeCategory === "all" || d.category === activeCategory;
        const q = search.toLowerCase();
        const matchSearch =
            !q ||
            d.topic.en.toLowerCase().includes(q) ||
            d.topic.ur.includes(search) ||
            d.definition.en.toLowerCase().includes(q) ||
            d.definition.ur.includes(search);
        return matchCat && matchSearch;
    });

    const visibleCategories =
        activeCategory === "all"
            ? CATEGORY_ORDER.filter((c) => grouped[c])
            : [activeCategory];

    return (
        <div className={isUr ? "urdu" : ""} dir={isUr ? "rtl" : "ltr"}>

            {/* ── Header ── */}
            <div className="mb-6">
                <h2
                    className="text-2xl font-bold mb-2"
                // style={{
                //     background: "linear-gradient(135deg, var(--accent-teal), var(--accent-blue))",
                //     WebkitBackgroundClip: "text",
                //     WebkitTextFillColor: "transparent",
                //     backgroundClip: "text",
                //     lineHeight: "1.6",
                //     padding: "5px"
                // }}
                >
                    {isUr ? "تعریفات" : "Definitions"}
                </h2>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    {isUr
                        ? `اس باب کی ${definitions.length} اہم تعریفات`
                        : `${definitions.length} key definitions for this chapter`}
                </p>
            </div>

            {/* ── Search ── */}
            <div className="relative mb-4">
                <span
                    className="absolute top-1/2 -translate-y-1/2 text-sm pointer-events-none"
                    style={{
                        color: "var(--text-muted)",
                        [isUr ? "right" : "left"]: "0.75rem",
                    }}
                >
                    🔍
                </span>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={isUr ? "تلاش کریں..." : "Search definitions..."}
                    className={`w-full text-sm rounded-xl py-2 border outline-none transition-all${isUr ? " urdu text-right" : ""}`}
                    style={{
                        background: "var(--bg-card)",
                        borderColor: "var(--border)",
                        color: "var(--text-primary)",
                        paddingLeft: isUr ? "0.75rem" : "2.25rem",
                        paddingRight: isUr ? "2.25rem" : "0.75rem",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent-teal)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                />
            </div>

            {/* ── Category filter pills ── */}
            <div className="flex flex-wrap gap-2 mb-6">
                <button
                    onClick={() => setActiveCategory("all")}
                    className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                    style={{
                        background: activeCategory === "all" ? "rgba(0,212,170,0.12)" : "transparent",
                        color: activeCategory === "all" ? "var(--accent-teal)" : "var(--text-muted)",
                        border: "1px solid",
                        borderColor: activeCategory === "all" ? "rgba(0,212,170,0.35)" : "transparent",
                    }}
                >
                    {isUr ? "سب" : "All"} ({definitions.length})
                </button>

                {CATEGORY_ORDER.filter((c) => grouped[c]).map((cat) => {
                    const meta = CATEGORY_META[cat];
                    const isActive = activeCategory === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium transition-all${isUr ? " urdu" : ""}`}
                            style={{
                                background: isActive ? "rgba(0,212,170,0.12)" : "transparent",
                                color: isActive ? "var(--accent-teal)" : "var(--text-muted)",
                                border: "1px solid",
                                borderColor: isActive ? "rgba(0,212,170,0.35)" : "transparent",
                            }}
                        >
                            <span>{meta.icon}</span>
                            <span>{isUr ? meta.ur : meta.en}</span>
                            <span style={{ opacity: 0.6 }}>({grouped[cat].length})</span>
                        </button>
                    );
                })}
            </div>

            {/* ── No results ── */}
            {filtered.length === 0 && (
                <div
                    className="text-center py-12 rounded-2xl border"
                    style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
                >
                    <div className="text-3xl mb-3">🔍</div>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        {isUr ? "کوئی نتیجہ نہیں ملا" : "No definitions found"}
                    </p>
                </div>
            )}

            {/* ── Cards grouped by category ── */}
            {filtered.length > 0 &&
                visibleCategories.map((cat) => {
                    const items = filtered.filter((d) => d.category === cat);
                    if (!items.length) return null;
                    const meta = CATEGORY_META[cat] ?? { en: cat, ur: cat, icon: "📌" };

                    return (
                        <div key={cat} className="mb-8">
                            {/* Category heading */}
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-base">{meta.icon}</span>
                                <h3
                                    className={`text-sm font-semibold uppercase tracking-wider${isUr ? " urdu" : ""}`}
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    {isUr ? meta.ur : meta.en}
                                </h3>
                                <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
                            </div>

                            {/* Definition cards */}
                            <div className="flex flex-col gap-3">
                                {items.map((def) => {
                                    const isOpen = expanded.has(def.id);
                                    const pri = PRIORITY_STYLE[def.exam_priority] ?? PRIORITY_STYLE.medium;

                                    return (
                                        <div
                                            key={def.id}
                                            className="rounded-xl border transition-all"
                                            style={{
                                                background: "var(--bg-card)",
                                                borderColor: isOpen ? "rgba(0,212,170,0.30)" : "var(--border)",
                                            }}
                                        >
                                            {/* Card header — always visible */}
                                            <button
                                                onClick={() => toggle(def.id)}
                                                className="w-full text-left px-5 py-4 flex items-start justify-between gap-4"
                                            >
                                                <div className="flex-1 min-w-0">
                                                    {/* Topic name + priority badge */}
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                        <span
                                                            className={`font-semibold text-sm${isUr ? " urdu" : ""}`}
                                                            style={{ color: "var(--text-primary)" }}
                                                        >
                                                            {isUr ? def.topic.ur : def.topic.en}
                                                        </span>
                                                        <span
                                                            className={`text-xs px-2 py-0.5 rounded-full font-medium${isUr ? " urdu" : ""}`}
                                                            style={{ background: pri.bg, color: pri.color }}
                                                        >
                                                            {isUr ? pri.label_ur : pri.label_en}
                                                        </span>
                                                    </div>

                                                    {/* Definition text */}
                                                    <p
                                                        className={`text-sm leading-relaxed${isUr ? " urdu" : ""}`}
                                                        style={{ color: "var(--text-secondary)" }}
                                                    >
                                                        {isUr ? def.definition.ur : def.definition.en}
                                                    </p>
                                                </div>

                                                {/* Expand chevron */}
                                                <span
                                                    className="text-xl shrink-0 mt-1 transition-transform duration-200"
                                                    style={{
                                                        color: "var(--text-muted)",
                                                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                                    }}
                                                >
                                                    ▾
                                                </span>
                                            </button>

                                            {/* Expanded: explanation + example */}
                                            {isOpen && (
                                                <div
                                                    className="px-5 pb-4 border-t"
                                                    style={{ borderColor: "var(--border)" }}
                                                >
                                                    {/* Explanation */}
                                                    <div className="mt-3 mb-3">
                                                        <span
                                                            className={`text-xs font-semibold uppercase tracking-wider${isUr ? " urdu" : ""}`}
                                                            style={{ color: "var(--accent-teal)" }}
                                                        >
                                                            {isUr ? "وضاحت" : "Explanation"}
                                                        </span>
                                                        <p
                                                            className={`mt-1 text-sm leading-relaxed${isUr ? " urdu" : ""}`}
                                                            style={{ color: "var(--text-secondary)" }}
                                                        >
                                                            {isUr ? def.explanation.ur : def.explanation.en}
                                                        </p>
                                                    </div>

                                                    {/* Example */}
                                                    <div
                                                        className="rounded-lg px-4 py-3"
                                                        style={{ background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.15)" }}
                                                    >
                                                        <span
                                                            className={`text-xs font-semibold uppercase tracking-wider${isUr ? " urdu" : ""}`}
                                                            style={{ color: "var(--accent-teal)" }}
                                                        >
                                                            {isUr ? "مثال" : "Example"}
                                                        </span>
                                                        <p
                                                            className={`mt-1 text-sm font-mono leading-relaxed${isUr ? " urdu font-sans" : ""}`}
                                                            style={{ color: "var(--text-primary)" }}
                                                        >
                                                            {isUr ? def.example.ur : def.example.en}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
        </div>
    );
}

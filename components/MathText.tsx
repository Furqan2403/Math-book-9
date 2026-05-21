import katex from 'katex';
import 'katex/dist/katex.min.css';
import { useMemo } from 'react';

interface MathTextProps {
    text: string;
    className?: string;
    style?: React.CSSProperties;
    isUr?: boolean;
}

export default function MathText({ text, className = '', style = {}, isUr = false }: MathTextProps) {
    const parts = useMemo(() => {
        if (!text) return [];

        const segments = text.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);

        return segments.map((part, i) => {
            // Display math $$...$$
            if (part.startsWith('$$') && part.endsWith('$$')) {
                const math = part.slice(2, -2);
                try {
                    const html = katex.renderToString(math, { displayMode: true, throwOnError: false });
                    return (
                        <span
                            key={i}
                            style={{
                                display: 'block',
                                textAlign: 'center',
                                direction: 'ltr',
                                unicodeBidi: 'embed',   // ← isolate کی جگہ embed
                                margin: '6px 0'
                            }}
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    );
                } catch { return <span key={i}>{part}</span>; }
            }

            // Inline math $...$
            if (part.startsWith('$') && part.endsWith('$')) {
                const math = part.slice(1, -1);
                try {
                    const html = katex.renderToString(math, { displayMode: false, throwOnError: false });
                    return (
                        <span
                            key={i}
                            style={{
                                display: 'inline-block',
                                direction: 'ltr',
                                unicodeBidi: 'embed',   // ← یہی key fix ہے
                                margin: '0 3px',
                                verticalAlign: 'middle'
                            }}
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    );
                } catch { return <span key={i}>{part}</span>; }
            }

            // Plain Urdu/English text
            return (
                <span
                    key={i}
                    style={{ whiteSpace: 'pre-wrap' }}
                >
                    {part}
                </span>
            );
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, isUr]);

    return (
        <span
            className={className}
            style={{
                ...style,
                display: "block",        // ← inline کی جگہ block
                direction: isUr ? "rtl" : "ltr",
                unicodeBidi: "plaintext",
                lineHeight: "2.5",       // ← katex اور urdu text کے لیے space
                wordBreak: "break-word",
            }}
        >
            {parts}
        </span>
    );
}
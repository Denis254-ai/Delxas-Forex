import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: ({ children }) => (
            <h1 className="text-4xl font-bold text-text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
                {children}
            </h1>
        ),
        h2: ({ children }) => (
            <h2 className="text-2xl font-semibold text-text-primary mt-10 mb-4 font-[family-name:var(--font-space-grotesk)]">
                {children}
            </h2>
        ),
        h3: ({ children }) => (
            <h3 className="text-xl font-semibold text-text-primary mt-8 mb-3 font-[family-name:var(--font-space-grotesk)]">
                {children}
            </h3>
        ),
        p: ({ children }) => (
            <p className="text-text-secondary leading-relaxed mb-4">
                {children}
            </p>
        ),
        ul: ({ children }) => (
            <ul className="list-disc list-inside text-text-secondary mb-4 space-y-2 ml-4">
                {children}
            </ul>
        ),
        ol: ({ children }) => (
            <ol className="list-decimal list-inside text-text-secondary mb-4 space-y-2 ml-4">
                {children}
            </ol>
        ),
        li: ({ children }) => (
            <li className="text-text-secondary">
                {children}
            </li>
        ),
        strong: ({ children }) => (
            <strong className="text-text-primary font-semibold">
                {children}
            </strong>
        ),
        a: ({ href, children }) => (
            <a
                href={href}
                className="text-cyan hover:text-electric-blue transition-colors underline"
            >
                {children}
            </a>
        ),
        code: ({ children }) => (
            <code className="bg-white/5 px-2 py-1 rounded text-cyan text-sm font-[family-name:var(--font-jetbrains-mono)]">
                {children}
            </code>
        ),
        pre: ({ children }) => (
            <pre className="bg-obsidian-light border border-white/10 rounded-xl p-4 overflow-x-auto mb-4">
                {children}
            </pre>
        ),
        blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-cyan pl-4 italic text-text-secondary my-6">
                {children}
            </blockquote>
        ),
        hr: () => (
            <hr className="border-white/10 my-8" />
        ),
        ...components,
    };
}

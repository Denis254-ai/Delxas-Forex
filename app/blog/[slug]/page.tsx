"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getPostBySlug } from "@/lib/blog";
import { useEffect, useState, ReactNode } from "react";

// Dynamically import the MDX content
const loadMDXContent = async (slug: string): Promise<{ default: React.ComponentType } | null> => {
    try {
        switch (slug) {
            case "delxas-system-online":
                return await import("@/content/blog/delxas-system-online.mdx");
            default:
                return null;
        }
    } catch {
        return null;
    }
};

export default function BlogPostPage() {
    const params = useParams();
    const slug = params.slug as string;
    const post = getPostBySlug(slug);
    const [Content, setContent] = useState<React.ComponentType | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (slug) {
            loadMDXContent(slug).then((module) => {
                if (module) {
                    setContent(() => module.default);
                }
                setLoading(false);
            });
        }
    }, [slug]);

    if (!post) {
        return (
            <main className="min-h-screen bg-obsidian flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-text-primary mb-4">Post not found</h1>
                    <Link href="/blog" className="text-cyan hover:underline">
                        ← Back to blog
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-obsidian py-24 px-6">
            <article className="max-w-3xl mx-auto">
                {/* Back link */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>
                </motion.div>

                {/* Header */}
                <motion.header
                    className="mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <div className="flex items-center gap-4 text-sm text-text-muted mb-6">
                        <span className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </span>
                        <span className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {post.author}
                        </span>
                    </div>

                    <h1 className="heading-hero text-text-primary">
                        {post.title}
                    </h1>
                </motion.header>

                {/* Content */}
                <motion.div
                    className="prose prose-invert max-w-none"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {loading ? (
                        <div className="flex items-center justify-center py-16">
                            <div className="w-8 h-8 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : Content ? (
                        <Content />
                    ) : (
                        <p className="text-text-muted">Failed to load content.</p>
                    )}
                </motion.div>

                {/* Footer */}
                <motion.footer
                    className="mt-16 pt-8 border-t border-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-cyan hover:gap-3 transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        More posts
                    </Link>
                </motion.footer>
            </article>
        </main>
    );
}

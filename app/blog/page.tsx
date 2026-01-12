"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <main className="min-h-screen bg-obsidian py-24 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>

                    <h1 className="heading-hero text-text-primary mb-4">
                        The DELXAS Blog
                    </h1>
                    <p className="text-xl text-text-secondary">
                        Insights, updates, and trading wisdom from our team.
                    </p>
                </motion.div>

                {/* Posts grid */}
                <div className="space-y-6">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.slug}
                            className="holographic-card p-6 md:p-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/blog/${post.slug}`} className="block group">
                                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                    <div className="flex items-center gap-4 text-sm text-text-muted">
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
                                </div>

                                <h2 className="text-2xl font-semibold text-text-primary mb-3 group-hover:text-cyan transition-colors font-[family-name:var(--font-space-grotesk)]">
                                    {post.title}
                                </h2>

                                <p className="text-text-secondary mb-4">
                                    {post.excerpt}
                                </p>

                                <span className="inline-flex items-center gap-2 text-cyan text-sm group-hover:gap-3 transition-all">
                                    Read more
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                {/* Empty state */}
                {posts.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-text-muted">No posts yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </main>
    );
}

export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    author: string;
    excerpt: string;
}

// In a production app, this would be generated from the MDX files
// For now, we'll keep a manual registry
export const blogPosts: BlogPost[] = [
    {
        slug: "delxas-system-online",
        title: "System Online: Welcome to DELXAS 1.0",
        date: "2026-01-12",
        author: "DELXAS Team",
        excerpt: "The Glass Terminal is live. Discover our new pricing structure, the 5-step roadmap to trading mastery, and what's next for our community.",
    },
];

export function getAllPosts(): BlogPost[] {
    return blogPosts.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

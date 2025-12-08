'use client';

import { useEffect } from 'react';

export default function BlogPage() {
  // Check if we're in development mode
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') {
      // Redirect or show not found in production
      window.location.href = '/';
    }
  }, []);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  const blogPosts = [
    {
      id: 1,
      title: 'Welcome to My Blog',
      excerpt: 'This is a development-only blog where I can experiment with content and ideas before publishing.',
      date: '2025-01-01',
      draft: true
    },
    {
      id: 2,
      title: 'Technical Thoughts',
      excerpt: 'Random thoughts about technology, programming, and development practices.',
      date: '2025-01-02',
      draft: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Blog</h1>
          <p className="text-text-secondary">
            Development-only blog - not visible in production
          </p>
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              ⚠️ This blog section is only visible in development mode and will not be included in production builds.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-semibold text-foreground">
                  {post.title}
                </h2>
                {post.draft && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
                    Draft
                  </span>
                )}
              </div>

              <p className="text-text-secondary mb-4">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <time className="text-text-secondary text-sm">
                  {post.date}
                </time>
                <button className="text-accent hover:text-accent/80 transition-colors">
                  Read more →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-foreground transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

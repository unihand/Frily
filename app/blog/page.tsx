import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';

export const metadata = {
  title: '官方博客 - Frily',
  description: 'Frily 官方博客，分享产品理念、使用技巧和最新动态。',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </Link>

        <header className="space-y-3 mb-12">
          <h1 className="text-4xl font-bold text-foreground text-balance">官方博客</h1>
          <p className="text-lg text-muted-foreground text-balance">
            产品理念、使用技巧与最新动态。
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="text-muted-foreground">暂无文章。</p>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group rounded-2xl border border-border bg-card p-6 hover:border-foreground/20 transition-colors"
              >
                <article className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    {post.date && <time>{post.date}</time>}
                    {post.author && <span>· {post.author}</span>}
                  </div>
                  <h2 className="text-xl font-semibold text-foreground group-hover:text-foreground/80 transition-colors text-balance">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                      {post.description}
                    </p>
                  )}
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

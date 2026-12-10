'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Search, X } from 'lucide-react';

export interface BlogListItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
}

interface BlogDirectoryFilterProps {
  blogs: BlogListItem[];
}

export default function BlogDirectoryFilter({ blogs }: BlogDirectoryFilterProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of blogs) {
      counts.set(b.category, (counts.get(b.category) || 0) + 1);
    }
    return [
      { name: 'All', count: blogs.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      if (activeCategory !== 'All' && b.category !== activeCategory) return false;
      if (!q) return true;
      return `${b.title} ${b.description} ${b.category}`.toLowerCase().includes(q);
    });
  }, [blogs, query, activeCategory]);

  return (
    <div>
      {/* Search + Category Controls */}
      <div className="nk-ticket p-4 sm:p-5 bg-white mb-8" style={{ borderTop: '3px solid #9f1239' }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9f1239]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides — e.g. Darjeeling, Airport, GST, Digha, One-way…"
              aria-label="Search travel guides"
              className="nk-input w-full pl-10 pr-10 py-2.5 text-sm text-[#101c24]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear guide search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#14202b]/45 hover:text-[#9f1239] cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter guides by category">
            {categories.map((cat) => {
              const active = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`nk-mono text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg border font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9f1239] text-white border-[#9f1239]'
                      : 'bg-[#fbf8f1] text-[#14202b]/75 border-[rgba(16,28,36,0.14)] hover:border-[#9f1239]'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="nk-ticket group flex flex-col overflow-hidden hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all"
              style={{ borderTop: '3px solid #9f1239' }}
            >
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 border border-[#9f1239]/25 px-2 py-0.5 rounded">
                    {blog.category}
                  </span>
                  <span className="nk-mono flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#14202b]/55">
                    <Clock size={11} /> {blog.readTime}
                  </span>
                </div>
                <h2 className="nk-display text-xl text-[#101c24] mb-2 group-hover:text-[#881337] transition-colors line-clamp-2">
                  {blog.title}
                </h2>
                <p className="text-[#14202b]/70 text-sm line-clamp-3 mb-4 flex-1">{blog.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-dashed border-[rgba(16,28,36,0.18)]">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/50">
                    {new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="nk-mono inline-flex items-center gap-1 text-[#881337] text-[11px] uppercase tracking-wider font-bold group-hover:gap-2 transition-all">
                    Read guide <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="nk-ticket p-8 bg-white text-center">
          <p className="nk-display text-xl text-[#101c24] mb-2">
            No guides matched &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-[#14202b]/65 mb-4">
            Try clearing your filter or ask our dispatch team directly for route tips and quotes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="nk-mono px-5 py-2.5 btn-dark text-xs uppercase tracking-wider cursor-pointer"
          >
            Show all {blogs.length} guides
          </button>
        </div>
      )}
    </div>
  );
}

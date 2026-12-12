import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Phone, Clock, ArrowRight } from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import ArticleReadingShell from '@/components/ArticleReadingShell';
import BookingForm from '@/components/BookingForm';
import ShareGuideBar from '@/components/ShareGuideBar';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, generateArticleSchema, generateFaqSchema, generateSpeakableSchema, fitTitle, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { getClusterLinksForArticle, getRelatedBlogsForArticle } from '@/lib/topicalClusters';
import { getBlogAeoQuestions } from '@/lib/aeoQuestions';
import blogsData from '@/data/blogs.json';

type Blog = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  category: string;
  date: string;
  readTime: string;
  content: string[];
};

const blogs = blogsData as Blog[];

// ── Inline markdown renderer ─────────────────────────────────────────────────
// Converts **bold** → <strong>, and strips any leftover ** pairs.
// Returns an array of React nodes safe to render inside any element.
function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="font-semibold text-[#101c24]">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

type ContentNode =
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { num: string; text: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'p'; text: string };

function toAnchorId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map(cell => cell.trim());
}

function isSeparatorRow(line: string): boolean {
  const cells = parseTableRow(line);
  return cells.length > 0 && cells.every(c => /^:?-{2,}:?$/.test(c));
}

function parseContentNodes(blocks: string[]): ContentNode[] {
  const rawLines = blocks.flatMap(b => b.split('\n'));
  const nodes: ContentNode[] = [];
  const usedIds = new Map<string, number>();

  let i = 0;
  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      const baseId = toAnchorId(text) || `section-${nodes.length + 1}`;
      const count = (usedIds.get(baseId) || 0) + 1;
      usedIds.set(baseId, count);
      const id = count > 1 ? `${baseId}-${count}` : baseId;
      nodes.push({ type: 'h2', text, id });
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      nodes.push({ type: 'h3', text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (line.startsWith('|') && line.includes('|', 1)) {
      const tableLines: string[] = [];
      while (i < rawLines.length) {
        const next = rawLines[i].trim();
        if (next.startsWith('|') && next.includes('|', 1)) {
          tableLines.push(next);
          i++;
        } else {
          break;
        }
      }
      if (tableLines.length >= 2) {
        const headers = parseTableRow(tableLines[0]);
        const dataLines = isSeparatorRow(tableLines[1]) ? tableLines.slice(2) : tableLines.slice(1);
        const rows = dataLines.map(parseTableRow).filter(r => r.some(Boolean));
        nodes.push({ type: 'table', headers, rows });
        continue;
      }
      for (const fallback of tableLines) {
        nodes.push({ type: 'p', text: fallback });
      }
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('- ')) {
        items.push(rawLines[i].trim().slice(2).trim());
        i++;
      }
      nodes.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: { num: string; text: string }[] = [];
      while (i < rawLines.length && /^\d+\.\s/.test(rawLines[i].trim())) {
        const cur = rawLines[i].trim();
        const num = cur.match(/^(\d+)/)?.[1] || String(items.length + 1);
        items.push({ num, text: cur.replace(/^\d+\.\s/, '').trim() });
        i++;
      }
      nodes.push({ type: 'ol', items });
      continue;
    }

    nodes.push({ type: 'p', text: line });
    i++;
  }

  return nodes;
}

// Pre-build blogs at build-time. Only serve pre-rendered pages, returning 404 for unknown slugs.
export const dynamicParams = false;
export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  return blogs.map(b => ({ slug: b.slug }));
}

const BLOG_SEO_TITLES: Record<string, string> = {
  'complete-guide-cab-service-kolkata': 'Kolkata Cab Service Guide 2026: Booking & Tips | NK Cab',
  'kolkata-to-darjeeling-road-trip-guide': 'Kolkata to Darjeeling Cab Guide 2026 | NK Cab',
  'kolkata-airport-cab-service-guide': 'Kolkata Airport (CCU) Cab Pickup Guide 2026 | NK Cab',
  'best-weekend-trips-from-kolkata': '10 Best Weekend Trips from Kolkata by Cab | NK Cab',
  'kolkata-to-puri-cab-jagannath-temple': 'Kolkata to Puri Cab Route & Jagannath Guide | NK Cab',
  'kolkata-wedding-car-rental-guide': 'Wedding Car Rental Guide Kolkata (2026) | NK Cab',
  'kolkata-to-digha-road-trip': 'Kolkata to Digha Cab Road & Timing Guide | NK Cab',
  'kolkata-corporate-car-rental': 'Corporate Cab Service Guide Kolkata | NK Cab',
  'kolkata-to-siliguri-cab-nh12': 'Kolkata to Siliguri Cab NH12 Route Guide | NK Cab',
  'kolkata-local-taxi-fare-chart': 'Kolkata Cab Rates & Quotes Guide 2026 | NK Cab',
  'nk-cab-vs-ola-uber-kolkata': 'NK Cab vs Ola & Uber in Kolkata (2026 Guide) | NK Cab',
  'ranchi-to-east-india-cab-guide': 'Ranchi Outstation Cab Route Guide 2026 | NK Cab',
  'monsoon-road-trip-east-india-tips': 'Monsoon Road Trips in East India by Cab | NK Cab',
  'kolkata-to-jamshedpur-nh16-highway-guide': 'Kolkata to Jamshedpur NH16 Cab Guide | NK Cab',
  'bhubaneswar-puri-konark-golden-triangle-cab-guide': 'Bhubaneswar Puri Konark Golden Triangle Cab | NK Cab',
  'patna-bodh-gaya-rajgir-nalanda-cab-guide': 'Patna, Bodh Gaya, Rajgir & Nalanda Cab Guide | NK Cab',
  'howrah-sealdah-railway-station-pickup-cab-guide': 'Howrah & Sealdah Station Cab Pickup Guide | NK Cab',
  'how-one-way-drop-taxi-works-east-india': 'How One-Way Drop Cabs Work in East India | NK Cab',
  'kolkata-to-west-bengal-cities-cab-guide': 'Kolkata to West Bengal Cities Cab Guide | NK Cab',
  'kolkata-to-jharkhand-cities-cab-guide': 'Kolkata to Jharkhand Cab Route Guide 2026 | NK Cab',
  'kolkata-to-odisha-cities-cab-guide': 'Kolkata to Odisha Cities Cab Guide 2026 | NK Cab',
  'kolkata-to-uttar-pradesh-cab-guide': 'Kolkata to Varanasi & Prayagraj Cab Guide | NK Cab',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find(b => b.slug === slug);
  if (!blog) return {};
  const seoTitle = BLOG_SEO_TITLES[blog.slug];
  return {
    title: fitTitle([seoTitle, `${blog.title} | NK Cab`, blog.title].filter(Boolean) as string[]),
    description: formatMetaDescription(blog.description),
    keywords: blog.keywords,
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: 'article',
      siteName: BUSINESS.name,
      url: `${BUSINESS.domain}/blog/${blog.slug}/`,
      locale: 'en_IN',
      publishedTime: blog.date,
      modifiedTime: blog.date,
      authors: [BUSINESS.name],
      images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: blog.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.description,
      images: [HERO_BANNER_IMAGES.default.url],
    },
    alternates: { canonical: `${BUSINESS.domain}/blog/${blog.slug}/` },
    other: { thumbnail: HERO_BANNER_IMAGES.default.url },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = blogs.find(b => b.slug === slug);
  if (!blog) notFound();

  const relatedBlogs = getRelatedBlogsForArticle(blog.slug, 3);
  const clusterLinks = getClusterLinksForArticle(blog.slug);
  const blogFaqs = getBlogAeoQuestions(blog.slug, blog.title);
  const articleSchema = generateArticleSchema(blog);
  const nodes = parseContentNodes(blog.content);
  const tocItems = nodes.filter((node): node is Extract<ContentNode, { type: 'h2' }> => node.type === 'h2');
  const wordCount = blog.content.join(' ').trim().split(/\s+/).filter(Boolean).length;
  const shareUrl = `${BUSINESS.domain}/blog/${blog.slug}/`;
  const dateLabel = (() => { try { return new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return blog.date; } })();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(blogFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema(`/blog/${blog.slug}/`, blog.title)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(generateBreadcrumbSchema([
          { name: 'Home', url: `${BUSINESS.domain}/` },
          { name: 'Blog', url: `${BUSINESS.domain}/blog/` },
          { name: blog.title, url: `${BUSINESS.domain}/blog/${blog.slug}/` },
        ]))
      }} />

      {/* Hero */}
      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner hideDots />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <Breadcrumbs items={[
            { name: 'Blog', href: '/blog' },
            { name: blog.title, href: `/blog/${blog.slug}` },
          ]} light />
          <div className="flex flex-wrap items-center gap-3 mt-4 mb-3 nk-mono text-[10px] uppercase tracking-wider">
            <span className="text-[#fcd34d] border border-[#f59e0b]/40 bg-[#f59e0b]/15 px-2 py-0.5 rounded">{blog.category}</span>
            <span className="flex items-center gap-1 text-white/75"><Clock size={11} /> {blog.readTime}</span>
            <span className="text-white/60">{wordCount.toLocaleString()} words</span>
            <span className="text-white/60">Updated {dateLabel}</span>
          </div>
          <h1 className="nk-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">{blog.title}</h1>
          <p className="voice-summary aeo-answer text-white/80 max-w-2xl leading-relaxed">{blog.description}</p>
        </div>
      </section>

      {/* Article Content with Sticky Progress & Scroll-Spy TOC */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <ArticleReadingShell
            tocItems={tocItems.map((item) => ({ id: item.id, text: item.text }))}
            shareUrl={shareUrl}
            articleTitle={blog.title}
            wordCount={wordCount}
            readTime={blog.readTime}
          >
            <div className="max-w-3xl">
              <article>
                <AioKeyTakeaways
                  title="Guide summary & verified operational facts"
                  verifiedDate={blog.date}
                  items={[
                    { label: 'Scope', value: blog.description },
                    { label: 'Booking desk', value: `${BUSINESS.phoneDisplay} (24/7 direct dispatch across 80+ East India cities)` },
                    { label: 'Pricing standard', value: 'Pre-confirmed surge-free quotation with tolls and parking itemized at actuals' },
                    { label: 'Topics', value: blog.keywords.slice(0, 4).join(' · ') },
                  ]}
                />
                {tocItems.length >= 2 && (
                  <nav aria-label="In this guide" className="lg:hidden nk-ticket p-4 bg-[#fbf8f1] border border-[rgba(16,28,36,0.12)] mb-8">
                    <p className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] font-bold mb-2.5">In this guide</p>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                      {tocItems.map((item, idx) => (
                        <li key={item.id}>
                          <a href={`#${item.id}`} className="text-[#101c24] hover:text-[#881337] hover:underline inline-flex items-baseline gap-1.5">
                            <span className="nk-mono text-[10px] text-[#9f1239] font-bold">{String(idx + 1).padStart(2, '0')}.</span>
                            <span>{item.text.replace(/\*\*/g, '')}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                {nodes.map((node, i) => {
                  if (node.type === 'h2') {
                    return (
                      <div key={i} className="mt-10 mb-3.5 flex items-start gap-3 scroll-mt-24 group" id={node.id}>
                        <span className="w-1.5 h-6 bg-[#9f1239] shrink-0 mt-1" />
                        <h2 className="nk-display text-xl md:text-2xl text-[#101c24] flex items-baseline gap-2">
                          <span>{renderInline(node.text)}</span>
                          <a
                            href={`#${node.id}`}
                            aria-label={`Jump to section ${node.text.replace(/\*\*/g, '')}`}
                            className="nk-mono text-sm text-[#9f1239]/40 group-hover:text-[#9f1239] transition-colors no-underline"
                          >
                            #
                          </a>
                        </h2>
                      </div>
                    );
                  }
                  if (node.type === 'h3') {
                    return (
                      <h3 key={i} className="nk-display text-lg text-[#101c24] mt-6 mb-2">
                        {renderInline(node.text)}
                      </h3>
                    );
                  }
                  if (node.type === 'table') {
                    return (
                      <div key={i} className="my-6">
                        {node.headers.length >= 3 && (
                          <p className="sm:hidden nk-mono text-[9px] uppercase tracking-wider text-[#14202b]/50 mb-1.5">
                            Swipe table horizontally →
                          </p>
                        )}
                        <div className="overflow-x-auto nk-ticket">
                          <table className="w-full border-collapse text-sm">
                            <thead>
                              <tr className="bg-[#101c24] text-white">
                                {node.headers.map((header, hi) => (
                                  <th key={hi} className="px-4 py-2.5 text-left nk-mono text-[10px] uppercase tracking-wider font-semibold">
                                    {renderInline(header)}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {node.rows.map((row, ri) => (
                                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-[#fbf8f1]'}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-4 py-2.5 text-[#14202b]/85 border-t border-[rgba(16,28,36,0.08)]">
                                      {renderInline(cell)}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  }
                  if (node.type === 'ol') {
                    return (
                      <ol key={i} className="space-y-2.5 my-4">
                        {node.items.map((item, oi) => (
                          <li key={oi} className="flex gap-3">
                            <span className="nk-mono flex-shrink-0 w-6 h-6 rounded bg-[#101c24] text-white text-[10px] font-bold flex items-center justify-center mt-0.5">
                              {item.num}
                            </span>
                            <span className="text-[#14202b]/80 text-[15px] leading-[1.75]">{renderInline(item.text)}</span>
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  if (node.type === 'ul') {
                    return (
                      <ul key={i} className="space-y-2 my-4">
                        {node.items.map((item, ui) => (
                          <li key={ui} className="flex gap-3">
                            <span className="flex-shrink-0 w-1.5 h-1.5 bg-[#9f1239] mt-2.5" />
                            <span className="text-[#14202b]/80 text-[15px] leading-[1.75]">{renderInline(item)}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  const isCallout = /^(\*\*)?(pro tip|tip|important|note):/i.test(node.text.trim());
                  if (isCallout) {
                    return (
                      <aside
                        key={i}
                        className="my-5 p-4 rounded-lg bg-[#fffbeb] border border-[#f59e0b]/40 text-[#101c24] text-sm leading-relaxed"
                        style={{ borderLeft: '4px solid #f59e0b' }}
                      >
                        {renderInline(node.text)}
                      </aside>
                    );
                  }
                  return (
                    <p key={i} className="text-[#14202b]/80 text-[15px] sm:text-base mb-4 leading-[1.78]">
                      {renderInline(node.text)}
                    </p>
                  );
                })}
              </article>

              <GeoCitationBlock
                title="Editorial source & verification"
                sourcePath={`/blog/${blog.slug}/`}
                verifiedDate={blog.date}
                methodology={`Prepared by the ${BUSINESS.name} East India Operations Desk using active dispatch records across Kolkata, Ranchi, Jamshedpur, Bhubaneswar, and Patna, highway toll rules, and commercial vehicle standards.`}
                citationLabel={`${BUSINESS.name} (${BUSINESS.domain}/blog/${blog.slug}/) — "${blog.title}"`}
              />

              {/* Share guide for referral & social signals */}
              <ShareGuideBar shareUrl={shareUrl} title={blog.title} />

              {/* Topic Cluster Spokes: Direct Commercial & Hub Links */}
              {clusterLinks.length > 0 && (
                <div className="nk-ticket p-6 mt-10" style={{ borderTop: '3px solid #f59e0b' }}>
                  <span className="nk-eyebrow mb-2">Related routes &amp; services</span>
                  <h2 className="nk-display text-xl text-[#101c24] mb-4">Book or explore related pages</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {clusterLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between gap-2 p-3 bg-[#f4efe6] border border-[rgba(16,28,36,0.1)] rounded-lg hover:border-[#9f1239] transition-colors group"
                      >
                        <div className="min-w-0">
                          <span className="nk-mono text-[9px] uppercase tracking-wider text-[#881337] font-bold block">{item.tag}</span>
                          <span className="text-sm font-semibold text-[#101c24] group-hover:text-[#881337] transition-colors truncate block">{item.label}</span>
                        </div>
                        <ArrowRight size={14} className="text-[#9f1239] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Author / Inline Quote CTA */}
              <div className="nk-ticket p-6 mt-12 text-center" style={{ borderTop: '3px solid #9f1239' }}>
                <span className="nk-eyebrow mb-3">Ready to book?</span>
                <h3 className="nk-display text-2xl text-[#101c24] mb-2">We&apos;re a call or form away</h3>
                <p className="text-[#14202b]/65 text-sm mb-5">Travel with {BUSINESS.name} — round-the-clock service, clear pricing, vetted drivers.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="#booking-form" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-sm uppercase tracking-wider">
                    Request 2-Min Quote <ArrowRight size={15} />
                  </a>
                  <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-dark text-sm uppercase tracking-wider">
                    <Phone size={16} /> {BUSINESS.phoneDisplay}
                  </a>
                  <a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi! I read "${blog.title}" and would like a cab quote.`)}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="mt-10">
                <BookingForm defaultFrom="Kolkata" compact />
              </div>
            </div>
          </ArticleReadingShell>
        </div>
      </section>

      <QuestionAnswersBlock
        items={blogFaqs}
        eyebrow="Key questions"
        heading="Quick questions answered from this guide"
        bgClass="bg-white"
      />

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <section className="py-12 lg:py-16 bg-[#f4efe6]">
          <div className="max-w-7xl mx-auto px-4">
            <span className="nk-eyebrow mb-3">Keep reading</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-6">More from the journal</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedBlogs.map((b) => (
                <Link key={b.slug} href={`/blog/${b.slug}`} className="nk-ticket group p-5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_rgba(16,28,36,0.12)] transition-all">
                  <span className="nk-mono text-[10px] uppercase tracking-wider text-[#881337] bg-[#9f1239]/10 border border-[#9f1239]/25 px-2 py-0.5 rounded">{b.category}</span>
                  <h3 className="nk-display text-base text-[#101c24] mt-3 mb-1 group-hover:text-[#881337] transition-colors line-clamp-2">{b.title}</h3>
                  <p className="nk-mono text-[10px] uppercase tracking-wider text-[#14202b]/40 line-clamp-2">{b.description}</p>
                  <span className="nk-mono inline-flex items-center gap-1 text-[#881337] text-[11px] uppercase tracking-wider font-bold mt-3">
                    Read <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
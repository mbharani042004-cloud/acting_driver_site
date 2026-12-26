import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Car,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { BLOG_CATEGORIES, blogPosts } from '../../data/blogPosts';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-surface pt-[76px]">
      {/* Dark Hero Header Matching Website Theme */}
      <section className="relative overflow-hidden bg-[#090A0D] py-16 md:py-22 px-6 border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(234, 164, 40, 0.14), transparent 72%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAA428]/35 bg-[#EAA428]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#EAA428] mb-5">
            <BookOpen className="h-3.5 w-3.5" />
            Ottuner Journal &bull; Chennai
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-white leading-[1.06]">
                Ottuner Blog &ndash; Acting Driver Guides &amp; Travel Tips in{' '}
                <span className="text-[#EAA428]">Chennai</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base md:text-lg text-[#CBD5E1] leading-relaxed text-justify">
                Practical insights on hiring professional acting drivers in Chennai, planning safe
                airport transfers, comparing local hourly vs full-day packages, and enjoying relaxed
                outstation road trips in your own car.
              </p>
            </div>

            {/* Quick Featured Highlight Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-[#121620]/90 p-5 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#EAA428] mb-2">
                  <span>Featured Guide</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {featuredPost.title}
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed line-clamp-2">
                  {featuredPost.excerpt}
                </p>
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#EAA428] hover:text-[#F3B038] transition-colors"
                >
                  Read Featured Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-4">
        <div className="rounded-2xl border border-line bg-white p-4 sm:p-5 shadow-xs flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Blog Categories">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#EAA428] text-[#090A0D] shadow-xs'
                      : 'bg-surface text-ink border border-line hover:border-[#EAA428]/50 hover:text-[#090A0D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Articles & Topics"
              aria-label="Search Articles and Topics"
              className="w-full rounded-lg border border-line bg-surface pl-10 pr-4 py-2.5 text-sm text-[#0F172A] placeholder:text-muted focus:border-[#EAA428] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Article Cards Grid */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white p-12 text-center shadow-xs">
            <p className="font-display text-2xl font-bold text-[#0F172A]">
              No Matching Articles Found
            </p>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search term or selecting All Categories to explore every travel
              guide.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#EAA428] hover:bg-[#D89520] px-5 py-2.5 text-sm font-bold text-[#090A0D] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EAA428]/55 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center rounded-md bg-[#EAA428]/14 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9A650B]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                      <Clock className="h-3.5 w-3.5 text-[#EAA428]" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link to={`/blog/${post.slug}`} className="block">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] group-hover:text-[#B9780F] transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-3 text-sm text-ink leading-relaxed text-justify">
                    {post.excerpt}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-line-light pt-4">
                    {post.highlights.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-muted leading-relaxed"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAA428]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line-light pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] group-hover:text-[#D89520] transition-colors"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Why Read & Book CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-4">
        <div className="rounded-2xl bg-[#090A0D] border border-white/10 p-8 md:p-10 text-white shadow-lg">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#EAA428] mb-2">
                <ShieldCheck className="h-4 w-4" />
                Trusted Acting Drivers Across Chennai
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Ready for a Smooth, Comfortable Journey?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl text-justify">
                Reserve a verified acting driver for local errands, airport drop-offs, night
                returns, or outstation family trips in Chennai with transparent packages and 24/7
                booking assistance.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#EAA428]" />
                  All Chennai Zones Covered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Car className="h-3.5 w-3.5 text-[#EAA428]" />
                  Manual &amp; Automatic Vehicles
                </span>
              </div>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/booking-form"
                className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#F3B038] via-[#EAA428] to-[#D89520] px-6 py-3.5 text-sm font-bold text-[#090A0D] shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Book a Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

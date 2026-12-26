import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react';
import { blogPosts } from '../../data/blogPosts';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-surface pt-[110px] pb-20 px-6">
        <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-10 text-center shadow-xs">
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Article Not Found
          </h1>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            The blog guide you requested could not be found. Browse our latest Chennai driving
            tips and travel guides below.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#EAA428] hover:bg-[#D89520] px-5 py-2.5 text-sm font-bold text-[#090A0D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-surface pt-[76px]">
      {/* Dark Article Hero */}
      <section className="relative overflow-hidden bg-[#090A0D] py-14 md:py-20 px-6 border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(234, 164, 40, 0.12), transparent 72%)',
          }}
        />
        <div className="relative mx-auto max-w-4xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#CBD5E1] hover:text-[#EAA428] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center rounded-md bg-[#EAA428] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#090A0D]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
              <Clock className="h-3.5 w-3.5 text-[#EAA428]" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
              <Calendar className="h-3.5 w-3.5 text-[#EAA428]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1]">
              <MapPin className="h-3.5 w-3.5 text-[#EAA428]" />
              Chennai Service Guide
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
            {post.title}
          </h1>

          <p className="mt-4 text-base md:text-lg text-[#CBD5E1] leading-relaxed text-justify">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <article className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-10 shadow-xs">
          {/* Key Takeaways */}
          <div className="rounded-xl border border-[#EAA428]/30 bg-[#FFFDF7] p-5 sm:p-6 mb-8">
            <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5">
              {post.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A] font-medium leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D89520] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base text-ink leading-relaxed text-justify"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom Article CTA */}
          <div className="mt-10 rounded-xl bg-[#090A0D] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Need an Acting Driver in Chennai Today?
              </h3>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Book your local, airport, night, or outstation driver in under a minute.
              </p>
            </div>
            <Link
              to="/booking-form"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#F3B038] via-[#EAA428] to-[#D89520] px-5 py-3 text-sm font-bold text-[#090A0D] transition-transform hover:-translate-y-0.5"
            >
              Book a Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* More Articles */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              More From Ottuner Blog
            </h2>
            <Link
              to="/blog"
              className="text-sm font-bold text-[#D89520] hover:text-[#B9780F] transition-colors"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-xl border border-line bg-white p-5 shadow-xs hover:border-[#EAA428]/55 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#9A650B] mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#B9780F] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] group-hover:text-[#D89520]">
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;

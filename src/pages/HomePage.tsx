import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { HERO_IMAGE } from '../data/demoData';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const { settings, programmes, indicators, posts, partners, testimonials } = useSite();

  const featuredProgrammes = programmes.filter((p) => p.featured).slice(0, 4);
  const latestPosts = posts.slice(0, 3);

  return (
    <div>
      <PageMeta title="Home" description={settings.seoDescription} />

      {/* Editorial Hero Section */}
      <section className="relative bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-[#16856B]">
                  {settings.orgAbbreviation} · Demonstration NGO Template
                </p>
                <h1
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-tight"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  Practical programmes built with local communities for lasting dignity.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {settings.tagline}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/programmes"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                  >
                    Explore programmes
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/donate"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-slate-300 text-[#102B46] hover:bg-slate-50 transition-colors whitespace-nowrap"
                  >
                    Donate
                  </Link>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed max-w-lg pt-4 border-t border-slate-200/80">
                  {settings.demoNotice}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative aspect-[16/11] lg:aspect-auto lg:flex-1 lg:min-h-[420px] bg-slate-100 overflow-hidden">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="Community leaders, youth, and women collaborating inside a sunlit learning hub"
                  fallbackTitle={settings.orgName}
                  fallbackCategory="Community Hub"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2.5">
                Fig. 1 — Illustrative community hub photograph for the Horizon Community Initiative demo site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Impact Indicators Strip (Fictional / Demo Baseline) */}
      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-6 border-b border-slate-200">
            <h2 className="font-display text-xl font-medium" style={{ color: 'var(--brand-primary)' }}>
              Impact indicators (Template baseline)
            </h2>
            <Link to="/impact" className="text-sm font-medium text-[#16856B] hover:underline whitespace-nowrap">
              View monitoring & reports
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {indicators.slice(0, 4).map((ind) => (
              <div key={ind.id} className="space-y-2">
                <p
                  className="font-mono-tabular text-3xl sm:text-4xl font-medium tracking-tight"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  {ind.value}
                </p>
                <p className="text-sm font-semibold text-[#102B46]">{ind.label}</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ind.timeframe} · {ind.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organisation Introduction, Vision & Mission */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium text-[#16856B]">About the initiative</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium leading-tight"
                style={{ color: 'var(--brand-primary)' }}
              >
                Transparent governance anchored in neighbourhood priorities.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                ImpactCore separates organisation identity, branding, and programme content from the
                application codebase—so every nonprofit, CBO, or foundation can manage a trustworthy
                public presence independently.
              </p>
              <div className="pt-2">
                <Link
                  to="/about/our-story"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B46] border-b border-[#16856B] pb-1 hover:text-[#16856B] transition-colors"
                >
                  Read our story and governance
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8">
              <div className="border-t border-slate-300 pt-6 space-y-3">
                <h3 className="font-display text-xl font-medium" style={{ color: 'var(--brand-primary)' }}>
                  Vision
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Resilient, inclusive communities where residents have equitable access to digital
                  skills, dignified livelihoods, preventive wellbeing, and transparent civic
                  leadership.
                </p>
              </div>
              <div className="border-t border-slate-300 pt-6 space-y-3">
                <h3 className="font-display text-xl font-medium" style={{ color: 'var(--brand-primary)' }}>
                  Mission
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To co-design practical, evidence-informed community programmes with local educators,
                  cooperatives, and volunteers while publishing clear accountability records.
                </p>
              </div>
              <div className="sm:col-span-2 border-t border-slate-200 pt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
                <span>Accountability</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Safeguarding first</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Community ownership</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Low-bandwidth accessibility</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programmes */}
      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#16856B]">Featured programmes</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-medium"
                style={{ color: 'var(--brand-primary)' }}
              >
                Core areas of community action
              </h2>
            </div>
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#102B46] hover:text-[#16856B] whitespace-nowrap"
            >
              View all {programmes.length} programmes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProgrammes.map((prog) => (
              <Link
                key={prog.id}
                to={`/programmes/${prog.slug}`}
                className="group bg-white border border-slate-200/90 flex flex-col hover:border-[#16856B] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={prog.imageUrl}
                    alt={prog.title}
                    fallbackTitle={prog.title}
                    fallbackCategory={prog.category}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 lg:p-8 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">
                      {prog.category} · {prog.location || 'Community Hubs'}
                    </p>
                    <h3
                      className="font-display text-2xl font-medium leading-snug"
                      style={{ color: 'var(--brand-primary)' }}
                    >
                      {prog.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {prog.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
                    Read programme brief
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News & Editorial Updates */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#16856B]">Latest news</p>
              <h2
                className="font-display text-3xl font-medium"
                style={{ color: 'var(--brand-primary)' }}
              >
                Updates, briefings, and field notes
              </h2>
            </div>
            <Link to="/news" className="text-sm font-medium text-[#102B46] hover:text-[#16856B] whitespace-nowrap">
              Browse all news
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <article key={post.id} className="flex flex-col justify-between space-y-4 pb-6 border-b border-slate-200 md:border-b-0">
                <div className="space-y-3">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={post.imageUrl}
                      alt={post.title}
                      fallbackTitle={post.title}
                      fallbackCategory={post.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    {post.category} · {post.publishedDate} · {post.author}
                  </p>
                  <h3 className="font-display text-xl font-medium leading-snug text-[#102B46]">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                </div>
                <Link
                  to={`/news/${post.slug}`}
                  className="text-sm font-medium text-[#16856B] hover:underline"
                >
                  Read article
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Demo Testimonials */}
      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-slate-200 mb-8">
              <h2 className="font-display text-2xl font-medium" style={{ color: 'var(--brand-primary)' }}>
                Partner organisations (Fictional demonstration slots)
              </h2>
              <Link to="/partners" className="text-sm text-[#16856B] hover:underline whitespace-nowrap">
                Become a partner
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((partner) => (
                <div key={partner.id} className="bg-white border border-slate-200 p-6 space-y-2">
                  <p className="text-xs text-slate-500">{partner.sector}</p>
                  <h3 className="font-display text-lg font-medium text-[#102B46]">{partner.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{partner.description}</p>
                </div>
              ))}
            </div>
          </div>

          {testimonials.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-slate-200">
              {testimonials.slice(0, 2).map((item) => (
                <blockquote key={item.id} className="space-y-4">
                  <p className="font-display italic text-xl leading-relaxed text-[#102B46]">
                    “{item.quote}”
                  </p>
                  <footer className="text-sm text-slate-600">
                    <span className="font-semibold text-[#102B46]">{item.authorName}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                    <span>{item.roleLabel}, {item.organisation}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Donate & Volunteer Call to Action */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-200 p-8 sm:p-12 bg-[#F5F7FA]">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-medium text-[#16856B]">Support community-led work</p>
              <h2
                className="font-display text-3xl font-medium"
                style={{ color: 'var(--brand-primary)' }}
              >
                Partner, volunteer, or register a programme enquiry
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                Payment processing remains disabled in demonstration mode until verified M-PESA,
                bank transfer, or PayPal credentials are configured. You can submit a pledge
                enquiry, volunteer application, or partnership request directly below.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/donate"
                className="px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--brand-secondary)' }}
              >
                Support & Donate
              </Link>
              <Link
                to="/volunteer"
                className="px-6 py-3 text-sm font-medium border border-[#102B46] text-[#102B46] hover:bg-white transition-colors whitespace-nowrap"
              >
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

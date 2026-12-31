import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';

export function NewsPage() {
  const { posts, settings } = useSite();
  const [queryText, setQueryText] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );

  const filtered = posts.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      (!queryText.trim() ||
        p.title.toLowerCase().includes(queryText.trim().toLowerCase()) ||
        p.excerpt.toLowerCase().includes(queryText.trim().toLowerCase())),
  );

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="bg-white">
      <PageMeta
        title="News"
        description={`Latest articles, programme updates, and briefings from ${settings.orgName}.`}
      />
      <PageBanner
        kicker="News & Briefings"
        title="Stories, lessons learned, and field updates"
        description="Search or filter published articles. Every article opens on its own shareable URL."
        breadcrumbs={[{ label: 'News' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-10 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[#102B46] text-white'
                  : 'bg-[#F5F7FA] text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search news..."
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            className="border border-slate-300 pl-9 pr-3 py-2 text-sm text-[#102B46] w-full sm:w-64 focus:outline-none focus:border-[#16856B]"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14 lg:py-20 space-y-14">
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-600">No articles match your filter.</p>
        ) : (
          <>
            {lead && (
              <Link
                to={`/news/${lead.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-slate-200 hover:border-[#16856B] transition-colors"
              >
                <div className="lg:col-span-7 aspect-[16/10] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={lead.imageUrl}
                    alt={lead.title}
                    fallbackTitle={lead.title}
                    fallbackCategory={lead.category}
                    priority
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      Featured · {lead.category} · {lead.publishedDate}
                    </p>
                    <h2 className="font-display text-3xl font-medium text-[#102B46] leading-tight">
                      {lead.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{lead.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
                    Read full article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            )}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rest.map((post) => (
                  <Link
                    key={post.id}
                    to={`/news/${post.slug}`}
                    className="group border border-slate-200 flex flex-col hover:border-[#16856B] transition-colors"
                  >
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={post.imageUrl}
                        alt={post.title}
                        fallbackTitle={post.title}
                        fallbackCategory={post.category}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs text-slate-500">
                          {post.category} · {post.publishedDate}
                        </p>
                        <h3 className="font-display text-xl font-medium text-[#102B46] leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#16856B]">
                        Read article
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

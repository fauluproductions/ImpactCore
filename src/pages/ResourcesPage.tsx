import { useMemo, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { isSafeUrl } from '../lib/firebase';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';
import type { Post } from '../types/domain';

type ResourceTab = 'news' | 'events' | 'documents';

export function ResourcesPage() {
  const { posts, events, documents } = useSite();
  const [tab, setTab] = useState<ResourceTab>('news');
  const [queryText, setQueryText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activePost, setActivePost] = useState<Post | null>(null);

  const categories = useMemo(() => {
    const source =
      tab === 'news'
        ? posts.map((p) => p.category)
        : tab === 'events'
        ? events.map((e) => e.category)
        : documents.map((d) => d.category);
    return ['All', ...Array.from(new Set(source))];
  }, [tab, posts, events, documents]);

  const term = queryText.trim().toLowerCase();

  const filteredPosts = posts.filter(
    (p) =>
      (categoryFilter === 'All' || p.category === categoryFilter) &&
      (!term || p.title.toLowerCase().includes(term) || p.excerpt.toLowerCase().includes(term)),
  );

  const filteredEvents = events.filter(
    (e) =>
      (categoryFilter === 'All' || e.category === categoryFilter) &&
      (!term || e.title.toLowerCase().includes(term) || e.description.toLowerCase().includes(term)),
  );

  const filteredDocs = documents.filter(
    (d) =>
      (categoryFilter === 'All' || d.category === categoryFilter) &&
      (!term || d.title.toLowerCase().includes(term) || d.summary.toLowerCase().includes(term)),
  );

  return (
    <div className="bg-white">
      <PageMeta
        title="News & Resources"
        description="Searchable news articles, community events, publications, and downloadable documents."
      />

      <section className="border-b border-slate-200/80 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-medium text-[#16856B]">News & resources</p>
            <h1
              className="font-display text-4xl sm:text-5xl font-medium leading-tight"
              style={{ color: 'var(--brand-primary)' }}
            >
              Articles, events, and public documents
            </h1>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 w-fit">
              {([
                ['news', 'News & Updates'],
                ['events', 'Events'],
                ['documents', 'Documents & Reports'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTab(key);
                    setCategoryFilter('All');
                  }}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    tab === key ? 'bg-[#102B46] text-white' : 'text-slate-600 hover:text-[#102B46]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  placeholder="Search resources..."
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  className="bg-white border border-slate-300 pl-9 pr-3 py-2 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B] w-60"
                />
              </div>
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-white border border-slate-300 px-3 py-2 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        {tab === 'news' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPosts.length === 0 ? (
              <p className="text-sm text-slate-600">No articles match your search.</p>
            ) : (
              filteredPosts.map((post) => (
                <article key={post.id} className="border border-slate-200 flex flex-col">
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
                      <h2 className="font-display text-xl font-medium leading-snug text-[#102B46]">
                        {post.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="text-left text-sm font-medium text-[#16856B] hover:underline"
                    >
                      Read full article
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'events' && (
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {filteredEvents.length === 0 ? (
              <p className="py-8 text-sm text-slate-600">No events match your search.</p>
            ) : (
              filteredEvents.map((evt) => (
                <div key={evt.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-3 space-y-1">
                    <p className="font-mono-tabular text-xs font-medium text-[#16856B]">{evt.dateLabel}</p>
                    <p className="text-xs text-slate-500">{evt.category}</p>
                  </div>
                  <div className="md:col-span-6 space-y-1.5">
                    <h2 className="font-display text-xl font-medium text-[#102B46]">{evt.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{evt.description}</p>
                    <p className="text-xs text-slate-500">Venue: {evt.location}</p>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    {isSafeUrl(evt.registrationUrl) ? (
                      <a
                        href={evt.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 text-xs font-medium text-white bg-[#102B46]"
                      >
                        Register
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">Registration link TBD</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'documents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDocs.length === 0 ? (
              <p className="text-sm text-slate-600">No documents match your search.</p>
            ) : (
              filteredDocs.map((docItem) => (
                <div key={docItem.id} className="border border-slate-200 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">
                      {docItem.category} · {docItem.year} · {docItem.fileFormat}
                    </p>
                    <h2 className="font-display text-xl font-medium text-[#102B46]">{docItem.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{docItem.summary}</p>
                  </div>
                  {isSafeUrl(docItem.downloadUrl) ? (
                    <a
                      href={docItem.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B] hover:underline"
                    >
                      <FileText className="w-4 h-4" />
                      Download {docItem.fileFormat}
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Placeholder entry — attach hosted PDF link in Admin Portal
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </section>

      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#102B46]/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 border border-slate-200">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {activePost.category} · {activePost.publishedDate} · {activePost.author}
                </p>
                <h2 className="font-display text-2xl font-medium text-[#102B46]">{activePost.title}</h2>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActivePost(null)}
                className="p-2 text-slate-500 hover:text-[#102B46]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activePost.body.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="px-5 py-2 text-sm font-medium text-white bg-[#102B46]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { FileText, Search } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { isSafeUrl } from '../../lib/firebase';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function PublicationsPage() {
  const { documents, settings } = useSite();
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(documents.map((d) => d.category)))],
    [documents],
  );

  const filtered = documents.filter(
    (d) =>
      (category === 'All' || d.category === category) &&
      (!term.trim() ||
        d.title.toLowerCase().includes(term.trim().toLowerCase()) ||
        d.summary.toLowerCase().includes(term.trim().toLowerCase())),
  );

  return (
    <div className="bg-white">
      <PageMeta
        title="Publications"
        description={`Searchable library of policy briefs, frameworks, and public documents from ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Resources · Publications"
        title="Public document library"
        description="Search and filter all published guides, frameworks, reports, and governance documents."
        breadcrumbs={[{ label: 'Resources', to: '/resources' }, { label: 'Publications' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium ${
                category === cat ? 'bg-[#102B46] text-white' : 'bg-[#F5F7FA] text-slate-700'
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
            placeholder="Search publications..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="border border-slate-300 pl-9 pr-3 py-2 text-sm w-full sm:w-64"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-600">No publications match your search.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((docItem) => (
              <div key={docItem.id} className="border border-slate-200 p-6 flex flex-col justify-between space-y-5">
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
                    Download file
                  </a>
                ) : (
                  <span className="text-xs text-slate-500">Link pending upload in Admin Portal</span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

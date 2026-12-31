import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageBanner } from '../components/PageBanner';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';

export function ProgrammesPage() {
  const { programmes, settings } = useSite();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(programmes.map((p) => p.category)));
    return ['All', ...unique];
  }, [programmes]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return programmes;
    return programmes.filter((p) => p.category === activeCategory);
  }, [programmes, activeCategory]);

  return (
    <div className="bg-white">
      <PageMeta
        title="Our Programmes"
        description={`Explore the dedicated community programme pages of ${settings.orgName}.`}
      />

      <PageBanner
        kicker="Our Programmes · Editable modules"
        title="Focused initiatives built around community needs"
        description="Every programme has its own dedicated page managed inside the administration dashboard. Select a programme below to explore objectives and ways to contribute."
        breadcrumbs={[{ label: 'Our Programmes' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-8 border-b border-slate-200 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'text-white bg-[#102B46]'
                : 'text-slate-700 bg-[#F5F7FA] hover:bg-slate-200/70'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-600">No programmes found for this category.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((prog) => (
              <Link
                key={prog.id}
                to={`/programmes/${prog.slug}`}
                className="group bg-white border border-slate-200 hover:border-[#16856B] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={prog.imageUrl}
                    alt={prog.title}
                    fallbackTitle={prog.title}
                    fallbackCategory={prog.category}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">
                      {prog.category} · {prog.location || 'Demo location'}
                    </p>
                    <h2 className="font-display text-2xl font-medium leading-snug text-[#102B46]">
                      {prog.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{prog.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
                    Open programme page
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

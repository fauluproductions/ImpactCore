import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageBanner } from '../components/PageBanner';
import { PageMeta } from '../components/PageMeta';

export function EventsPage() {
  const { events, settings } = useSite();
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(events.map((e) => e.category)))],
    [events],
  );

  const filtered = events.filter((e) => category === 'All' || e.category === category);

  return (
    <div className="bg-white">
      <PageMeta
        title="Events"
        description={`Upcoming workshops, community briefings, and volunteer events from ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Events & Gatherings"
        title="Community briefings, clinics, and volunteer days"
        description="Browse upcoming sessions. Open any event to view full details, venue guidance, and registration links."
        breadcrumbs={[{ label: 'Events' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-10 border-b border-slate-200 flex flex-wrap gap-2">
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
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-600">No events scheduled in this category.</p>
        ) : (
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {filtered.map((evt) => (
              <div key={evt.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-3 space-y-1.5">
                  <p className="inline-flex items-center gap-2 font-mono-tabular text-xs font-medium text-[#16856B]">
                    <Calendar className="w-4 h-4" />
                    {evt.dateLabel}
                  </p>
                  <p className="text-xs text-slate-500">{evt.category}</p>
                </div>
                <div className="md:col-span-6 space-y-2">
                  <h2 className="font-display text-2xl font-medium text-[#102B46]">{evt.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{evt.description}</p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {evt.location}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    to={`/events/${evt.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                  >
                    Event details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

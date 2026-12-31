import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';
import { SafeImage } from '../../components/SafeImage';

const MILESTONES = [
  {
    period: 'Phase 01',
    title: 'Community Listening & Needs Mapping',
    detail: 'Placeholder milestone for founding consultations with residents, teachers, and neighbourhood committees.',
  },
  {
    period: 'Phase 02',
    title: 'First Community Learning Hub',
    detail: 'Placeholder milestone for launching shared computer access, literacy clinics, and mentorship circles.',
  },
  {
    period: 'Phase 03',
    title: 'Cooperative & Livelihoods Expansion',
    detail: 'Placeholder milestone for adding bookkeeping workshops, micro-enterprise support, and artisan collectives.',
  },
  {
    period: 'Phase 04',
    title: 'Formal Governance & Public Accountability',
    detail: 'Placeholder milestone for adopting safeguarding rules, publishing annual reports, and opening confidential feedback channels.',
  },
];

export function OurStoryPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Our Story"
        description={`Founding background and community milestones for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="About Us · Our Story"
        title="Rooted in neighbourhood priorities from day one"
        description="A dedicated editorial narrative page where your organisation can document its origins, turning points, and lessons learned."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Our Story' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-slate-200/80">
        <article className="lg:col-span-7 space-y-5 text-base text-slate-700 leading-relaxed">
          <h2 className="font-display text-3xl font-medium text-[#102B46]">Why we exist</h2>
          <p>
            Every strong nonprofit or community-based organisation begins with practical local
            problems identified by the people experiencing them. Use this space to describe your
            founding volunteers, first community meetings, and the core gap your work addresses.
          </p>
          <p>
            Because {settings.orgName} is a fictional demonstration organisation built on
            ImpactCore, all milestone phases below serve as structured placeholders ready to be
            customized with verified dates and achievements.
          </p>
          <p className="text-xs font-mono-tabular text-slate-500 pt-2">
            Registration note: {settings.registrationLabel}
          </p>
        </article>
        <div className="lg:col-span-5 space-y-2.5">
          <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
            <SafeImage
              src="/src/assets/images/programme_livelihoods_1798717492087.jpg"
              alt="Artisan cooperative reviewing notebooks together"
              fallbackTitle="Community Origins"
              fallbackCategory="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-slate-500">
            Fig. 2 — Illustrative cooperative gathering representing community-led origins.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-10">
        <h2 className="font-display text-3xl font-medium text-[#102B46]">
          Milestone framework (Demo placeholders)
        </h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {MILESTONES.map((item) => (
            <div key={item.period} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4">
              <p className="md:col-span-2 font-mono-tabular text-sm font-medium text-[#16856B]">
                {item.period}
              </p>
              <h3 className="md:col-span-4 font-display text-xl font-medium text-[#102B46]">
                {item.title}
              </h3>
              <p className="md:col-span-6 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            to="/about/mission-vision"
            className="px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            Read our vision & mission
          </Link>
          <Link
            to="/about/leadership"
            className="px-6 py-3 text-sm font-medium border border-slate-300 text-[#102B46] hover:bg-slate-50"
          >
            Meet the leadership
          </Link>
        </div>
      </section>
    </div>
  );
}

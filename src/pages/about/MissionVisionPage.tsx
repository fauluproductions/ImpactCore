import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

const VALUES = [
  ['Integrity', 'Publishing honest reports, verified numbers, and clear boundaries between targets and confirmed outcomes.'],
  ['Dignity & Safeguarding', 'Protecting children, women, and vulnerable community members across every programme and online channel.'],
  ['Local Ownership', 'Designing activities alongside residents, schools, cooperatives, and civic groups rather than prescribing from outside.'],
  ['Accessibility', 'Maintaining plain-language, mobile-first, low-bandwidth communications usable across diverse devices.'],
];

const OBJECTIVES = [
  ['01', 'Strengthen foundational education and digital fluency for students and young adults.'],
  ['02', 'Equip community cooperatives and small enterprises with transparent bookkeeping and market tools.'],
  ['03', 'Expand mentorship pathways for women and youth taking on civic leadership roles.'],
  ['04', 'Maintain timely, dignified health awareness and humanitarian readiness standards.'],
];

export function MissionVisionPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Vision and Mission"
        description={`Vision, mission, values, and strategic objectives of ${settings.orgName}.`}
      />
      <PageBanner
        variant="navy"
        kicker="About Us · Vision & Mission"
        title="Purpose, values, and long-term commitments"
        description="Clear strategic direction helps donors, volunteers, and community members evaluate whether our work aligns with theirs."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Vision & Mission' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-slate-200/80">
        <div className="border-t border-[#16856B] pt-6 space-y-3">
          <p className="text-xs font-medium text-[#16856B]">Our Vision</p>
          <h2 className="font-display text-3xl font-medium text-[#102B46] leading-snug">
            Resilient, inclusive communities where every household can learn, earn, and lead with dignity.
          </h2>
        </div>
        <div className="border-t border-[#102B46] pt-6 space-y-3">
          <p className="text-xs font-medium text-slate-500">Our Mission</p>
          <h2 className="font-display text-3xl font-medium text-[#102B46] leading-snug">
            To co-design practical, transparent community programmes with local educators, cooperatives, and volunteers.
          </h2>
        </div>
      </section>

      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-10">
          <h2 className="font-display text-3xl font-medium text-[#102B46]">Core values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map(([title, desc]) => (
              <div key={title} className="bg-white border border-slate-200 p-7 space-y-2">
                <h3 className="font-display text-xl font-medium text-[#102B46]">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-8">
        <h2 className="font-display text-3xl font-medium text-[#102B46]">Strategic objectives</h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {OBJECTIVES.map(([num, text]) => (
            <div key={num} className="py-5 flex items-baseline gap-6">
              <span className="font-mono-tabular text-sm text-[#16856B]">{num}</span>
              <p className="text-base text-slate-700">{text}</p>
            </div>
          ))}
        </div>
        <div className="pt-4">
          <Link
            to="/programmes"
            className="inline-block px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--brand-secondary)' }}
          >
            See how programmes deliver this mission
          </Link>
        </div>
      </section>
    </div>
  );
}

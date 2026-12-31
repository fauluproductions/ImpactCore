import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function CareersPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Careers"
        description={`Open vacancies, fellowships, and procurement notices at ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Get Involved · Careers & Opportunities"
        title="Work with our community teams"
        description="Transparent recruitment standards anchored in equal opportunity, safeguarding checks, and fair local hiring."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-12">
        <div className="border border-slate-200 bg-[#F5F7FA] p-8 sm:p-10 space-y-3">
          <p className="text-xs font-medium text-[#16856B]">Current openings</p>
          <h2 className="font-display text-2xl font-medium text-[#102B46]">
            No paid vacancies listed in demonstration mode
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            When recruiting, post verified job descriptions, deadlines, and safeguarding
            requirements here or under News. Never charge applicants a recruitment fee.
          </p>
          <div className="pt-3 flex flex-wrap gap-3">
            <Link to="/volunteer" className="px-5 py-2.5 text-sm font-medium text-white bg-[#16856B]">
              Apply to volunteer
            </Link>
            <Link to="/contact" className="px-5 py-2.5 text-sm font-medium border border-slate-300 bg-white text-[#102B46]">
              Contact secretariat
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            ['Equal Opportunity', 'Selection decisions are grounded strictly in role-relevant skills and community alignment.'],
            ['Safeguarding Screening', 'All roles involving youth, families, or vulnerable residents require reference and conduct checks.'],
            ['Transparent Tenders', 'Consultancy and procurement notices should be published with clear scoring criteria and closing dates.'],
          ].map(([title, desc]) => (
            <div key={title} className="border-t border-slate-200 pt-5 space-y-2">
              <h3 className="font-display text-xl font-medium text-[#102B46]">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

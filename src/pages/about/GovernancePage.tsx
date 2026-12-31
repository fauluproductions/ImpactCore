import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function GovernancePage() {
  const { team, settings } = useSite();
  const board = team.filter((m) => m.group === 'board');

  return (
    <div className="bg-white">
      <PageMeta
        title="Governance"
        description={`Board oversight, fiduciary controls, and accountability framework for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="About Us · Governance"
        title="Independent oversight and responsible stewardship"
        description="Strong governance separates fiduciary oversight from day-to-day programme execution, protecting both donors and community members."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Governance' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            ['Board Oversight', 'Reviews annual strategy, financial controls, risk registers, and executive accountability.'],
            ['Financial Transparency', 'Publishes audited statements and separates restricted programme funds from general reserves.'],
            ['Safeguarding & Ethics', 'Enforces conflict-of-interest disclosures, privacy protection, and confidential reporting pathways.'],
          ].map(([title, desc]) => (
            <div key={title} className="border-t border-slate-300 pt-5 space-y-2">
              <h2 className="font-display text-xl font-medium text-[#102B46]">{title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46] pb-3 border-b border-slate-200">
            Board of governance (Fictional demo profiles)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {board.map((member) => (
              <article key={member.id} className="border border-slate-200 p-7 space-y-2">
                <p className="text-xs font-medium text-[#16856B]">{member.roleTitle}</p>
                <h3 className="font-display text-2xl font-medium text-[#102B46]">{member.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="bg-[#F5F7FA] border border-slate-200 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-medium text-[#102B46]">Policies & annual filings</h3>
            <p className="text-sm text-slate-600">
              Review our privacy policy, safeguarding charter, and downloadable governance records.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/policies" className="px-5 py-2.5 text-sm font-medium text-white bg-[#102B46] whitespace-nowrap">
              View Policies
            </Link>
            <Link to="/resources/annual-reports" className="px-5 py-2.5 text-sm font-medium border border-slate-300 bg-white text-[#102B46] whitespace-nowrap">
              Annual Reports
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function LeadershipPage() {
  const { team, settings } = useSite();
  const leadership = team.filter((m) => m.group === 'leadership');
  const operations = team.filter((m) => m.group === 'operations');

  return (
    <div className="bg-white">
      <PageMeta
        title="Leadership"
        description={`Executive and programme leadership profiles for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="About Us · Leadership (Fictional Demo Profiles)"
        title="The team guiding daily operations"
        description="Manage leadership names, roles, biographies, and visibility directly inside the Administration Portal."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Leadership' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-16">
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46] pb-3 border-b border-slate-200">
            Executive leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((member) => (
              <article key={member.id} className="border border-slate-200 p-8 space-y-3">
                <p className="text-xs font-medium text-[#16856B]">{member.roleTitle}</p>
                <h3 className="font-display text-2xl font-medium text-[#102B46]">{member.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>

        {operations.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#102B46] pb-3 border-b border-slate-200">
              Programmes & evaluation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {operations.map((member) => (
                <article key={member.id} className="bg-[#F5F7FA] border border-slate-200 p-6 space-y-2">
                  <p className="text-xs font-medium text-[#16856B]">{member.roleTitle}</p>
                  <h3 className="font-display text-xl font-medium text-[#102B46]">{member.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 flex flex-wrap gap-4">
          <Link to="/about/governance" className="px-5 py-2.5 text-sm font-medium text-white bg-[#102B46]">
            View Board Governance
          </Link>
          <Link to="/careers" className="px-5 py-2.5 text-sm font-medium border border-slate-300 text-[#102B46]">
            Careers & opportunities
          </Link>
        </div>
      </section>
    </div>
  );
}

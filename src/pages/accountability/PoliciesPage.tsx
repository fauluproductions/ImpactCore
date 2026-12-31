import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { isSafeUrl } from '../../lib/firebase';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function PoliciesPage() {
  const { documents, settings } = useSite();
  const policies = documents.filter(
    (d) => d.category === 'Governance' || d.category === 'Financial Transparency',
  );

  return (
    <div className="bg-white">
      <PageMeta
        title="Policies"
        description={`Institutional policies, privacy commitments, safeguarding, and governance documents for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Accountability · Policies"
        title="Institutional policies and governance standards"
        description="Replace these demonstration policy pages with legally reviewed versions appropriate for your operating jurisdiction."
        breadcrumbs={[{ label: 'Policies' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              to: '/privacy-policy',
              title: 'Privacy Policy',
              desc: 'How supporter, volunteer, and beneficiary personal information is collected, isolated, and protected.',
            },
            {
              to: '/safeguarding',
              title: 'Safeguarding',
              desc: 'Commitments preventing harm, exploitation, harassment, and discrimination across all programmes.',
            },
            {
              to: '/report-concern',
              title: 'Report a Concern',
              desc: 'Confidential complaints, safeguarding, and whistleblowing channel restricted to administrators.',
            },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group border border-slate-200 p-7 flex flex-col justify-between space-y-6 hover:border-[#16856B] transition-colors"
            >
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[#102B46]">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
                Open policy page
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46] pb-3 border-b border-slate-200">
            Downloadable governance documents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {policies.map((docItem) => (
              <div key={docItem.id} className="bg-[#F5F7FA] border border-slate-200 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-500">{docItem.category} · {docItem.year}</p>
                  <h3 className="font-display text-lg font-medium text-[#102B46]">{docItem.title}</h3>
                  <p className="text-sm text-slate-600">{docItem.summary}</p>
                </div>
                {isSafeUrl(docItem.downloadUrl) ? (
                  <a href={docItem.downloadUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-[#16856B] hover:underline">
                    <FileText className="w-4 h-4" />
                    Download {docItem.fileFormat}
                  </a>
                ) : (
                  <span className="text-xs text-slate-500">Attach hosted PDF URL in Admin Portal</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

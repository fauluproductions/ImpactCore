import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { isSafeUrl } from '../../lib/firebase';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function AnnualReportsPage() {
  const { documents, settings } = useSite();
  const reports = documents.filter(
    (d) =>
      d.category === 'Annual Report' ||
      d.category === 'Impact Report' ||
      d.category === 'Financial Transparency',
  );

  return (
    <div className="bg-white">
      <PageMeta
        title="Annual Reports"
        description={`Annual narrative reports, impact evaluations, and audited financial report slots for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Resources · Annual Reports"
        title="Annual reporting and financial statements"
        description="Attach board-approved PDF URLs in the Documents module of the Administration Portal to publish downloadable reports."
        breadcrumbs={[{ label: 'Resources', to: '/resources' }, { label: 'Annual Reports' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-10">
        {reports.length === 0 ? (
          <p className="text-sm text-slate-600">No annual reports published yet.</p>
        ) : (
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {reports.map((docItem) => (
              <div key={docItem.id} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-2 font-mono-tabular text-sm text-[#16856B]">
                  {docItem.year} · {docItem.fileFormat}
                </div>
                <div className="md:col-span-7 space-y-1">
                  <h2 className="font-display text-xl font-medium text-[#102B46]">{docItem.title}</h2>
                  <p className="text-sm text-slate-600">{docItem.summary}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  {isSafeUrl(docItem.downloadUrl) ? (
                    <a
                      href={docItem.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#102B46]"
                    >
                      <FileText className="w-4 h-4" />
                      Download
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">PDF pending upload</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-4">
          <Link to="/resources/publications" className="text-sm font-medium text-[#16856B] hover:underline">
            Browse Publications
          </Link>
          <span className="text-slate-300">·</span>
          <Link to="/impact" className="text-sm font-medium text-[#102B46] hover:underline">
            View Impact Indicators
          </Link>
        </div>
      </section>
    </div>
  );
}

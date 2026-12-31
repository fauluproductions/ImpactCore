import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { isSafeUrl } from '../lib/firebase';
import { PageBanner } from '../components/PageBanner';
import { PageMeta } from '../components/PageMeta';

export function ImpactPage() {
  const { indicators, documents, testimonials } = useSite();

  const reports = documents.filter((d) =>
    d.category === 'Annual Report' || d.category === 'Impact Report',
  );

  return (
    <div className="bg-white">
      <PageMeta
        title="Our Impact"
        description="Monitoring and evaluation indicators, beneficiary reporting placeholders, annual reports, and impact reports."
      />

      <PageBanner
        variant="navy"
        kicker="Our Impact & Evaluation · Template Baseline"
        title="Evidence-first reporting without inflated vanity metrics"
        description="In this demonstration build, beneficiary figures are intentionally marked TBD until replaced with verified monitoring data inside the administration dashboard."
        breadcrumbs={[{ label: 'Our Impact' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-b border-slate-200/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-slate-200 mb-8">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">
            Monitoring & evaluation indicators
          </h2>
          <span className="text-xs text-slate-500">All values editable in Admin Portal</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-300 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Indicator</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Reported Value</th>
                <th className="py-3 pr-4">Period / Status</th>
                <th className="py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {indicators.map((ind) => (
                <tr key={ind.id} className="hover:bg-[#F5F7FA]/60">
                  <td className="py-4 pr-4 font-medium text-[#102B46]">{ind.label}</td>
                  <td className="py-4 pr-4 text-slate-600">{ind.category}</td>
                  <td className="py-4 pr-4 font-mono-tabular font-medium text-[#102B46]">{ind.value}</td>
                  <td className="py-4 pr-4 text-slate-600">{ind.timeframe}</td>
                  <td className="py-4 text-slate-600 max-w-md">{ind.context}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-b border-slate-200/80">
        <div className="space-y-3 mb-10 max-w-2xl">
          <p className="text-xs font-medium text-[#16856B]">Success stories (Fictional demo slots)</p>
          <h2 className="font-display text-3xl font-medium text-[#102B46]">
            Consent-checked community voices
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Protect beneficiary dignity by publishing stories only with informed written consent and
            using pseudonyms whenever safety or privacy requires it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="bg-[#F5F7FA] border border-slate-200 p-8 space-y-4">
              <p className="font-display italic text-lg leading-relaxed text-[#102B46]">
                “{item.quote}”
              </p>
              <footer className="text-xs text-slate-600">
                <span className="font-semibold text-[#102B46]">{item.authorName}</span>
                <span className="mx-2 text-slate-300">·</span>
                <span>{item.roleLabel}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#102B46]">
              Annual reports & impact reports
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Upload verified PDF report links inside the Document Management section of the Admin Portal.
            </p>
          </div>
          <Link to="/resources/publications" className="text-sm font-medium text-[#16856B] hover:underline whitespace-nowrap">
            All publications
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((docItem) => (
            <div key={docItem.id} className="border border-slate-200 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  {docItem.category} · {docItem.year} · {docItem.fileFormat}
                </p>
                <h3 className="font-display text-xl font-medium text-[#102B46]">{docItem.title}</h3>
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
                  Download report
                </a>
              ) : (
                <p className="text-xs text-slate-500">
                  Document URL not attached yet (configure inside Admin Portal).
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

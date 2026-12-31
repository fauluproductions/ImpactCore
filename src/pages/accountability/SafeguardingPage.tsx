import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function SafeguardingPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Safeguarding"
        description={`Safeguarding standards and community protection commitments of ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Accountability · Safeguarding"
        title="Zero tolerance for harm, abuse, or exploitation"
        description="Every staff member, board trustee, volunteer, and partner must uphold dignified and safe environments across all community activities."
        breadcrumbs={[{ label: 'Policies', to: '/policies' }, { label: 'Safeguarding' }]}
      />

      <section className="max-w-3xl mx-auto px-6 py-16 space-y-8 text-base text-slate-700 leading-relaxed">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Core safeguarding principles</h2>
          <ul className="space-y-2.5 text-sm sm:text-base list-disc pl-5">
            <li>Zero tolerance for sexual exploitation, abuse, harassment, or retaliation.</li>
            <li>Mandatory code-of-conduct acknowledgement before field volunteering begins.</li>
            <li>Informed consent before capturing or publishing any participant photograph or quote.</li>
            <li>Confidential reporting with database-level restriction to verified administrators only.</li>
          </ul>
        </div>

        <div className="bg-[#F5F7FA] border border-slate-200 p-7 space-y-3">
          <h3 className="font-display text-xl font-medium text-[#102B46]">Need to raise a concern?</h3>
          <p className="text-sm text-slate-600">
            Reports may be submitted anonymously or with contact information through our dedicated
            confidential portal.
          </p>
          <Link
            to="/report-concern"
            className="inline-block px-5 py-2.5 text-sm font-medium text-white bg-[#102B46]"
          >
            Report a Concern
          </Link>
        </div>
      </section>
    </div>
  );
}

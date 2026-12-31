import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function PrivacyPolicyPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Privacy Policy"
        description={`Data protection and privacy policy overview for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Accountability · Privacy Policy (Template)"
        title="Data protection and privacy"
        description="Template policy outlining how personal information is handled on ImpactCore. Review with legal counsel before public launch."
        breadcrumbs={[{ label: 'Policies', to: '/policies' }, { label: 'Privacy Policy' }]}
      />

      <article className="max-w-3xl mx-auto px-6 py-16 space-y-8 text-base text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">1. Information we collect</h2>
          <p>
            When visitors voluntarily submit contact messages, volunteer applications, partnership
            enquiries, donation pledges, or feedback reports, only the fields displayed on those
            forms are stored. No covert payment card capture or unnecessary tracking is active.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">2. Access control & beneficiary privacy</h2>
          <p>
            Submitted records are protected by server-enforced database security rules. Public
            visitors cannot read private forms, staff access follows assigned roles (Admin, Editor,
            Viewer), and beneficiary records must never be published without explicit consent.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">3. Data retention & contact rights</h2>
          <p>
            To request access, correction, or deletion of personal data submitted through this
            website, contact our secretariat at{' '}
            <span className="font-medium text-[#102B46]">{settings.contactEmail}</span>.
          </p>
        </section>
        <div className="pt-6 border-t border-slate-200 flex gap-6 text-sm">
          <Link to="/safeguarding" className="text-[#16856B] hover:underline">Safeguarding Policy</Link>
          <Link to="/report-concern" className="text-[#102B46] hover:underline">Report a Concern</Link>
        </div>
      </article>
    </div>
  );
}

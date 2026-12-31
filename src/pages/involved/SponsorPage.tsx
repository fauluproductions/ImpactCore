import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../../lib/firebase';
import { sponsorshipFormSchema } from '../../lib/validation';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function SponsorPage() {
  const { programmes, settings } = useSite();
  const [form, setForm] = useState({
    organisationName: '',
    contactName: '',
    email: '',
    enquiryType: 'sponsorship' as 'sponsorship' | 'partnership' | 'in_kind',
    programmeInterest: programmes[0]?.title || 'Education',
    details: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = sponsorshipFormSchema.safeParse(form);
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    const id = safeId('spon');
    try {
      await setDoc(doc(db, 'sponsorship_enquiries', id), {
        ...parsed.data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setForm({
        organisationName: '',
        contactName: '',
        email: '',
        enquiryType: 'sponsorship',
        programmeInterest: programmes[0]?.title || 'Education',
        details: '',
        honeypot: '',
      });
      setStatus({ type: 'ok', text: 'Sponsorship enquiry recorded. Our team will follow up with programme scope details.' });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not submit your enquiry right now.' });
      handleFirestoreError(err, OperationType.CREATE, `sponsorship_enquiries/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Sponsor a Programme"
        description={`Sponsor community cohorts, equipment, or programme pillars at ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Get Involved · Sponsor a Programme"
        title="Underwrite targeted community programmes"
        description="Support specific training cohorts, learning materials, cooperative clinics, or in-kind equipment needs with clear accountability reporting."
        breadcrumbs={[{ label: 'Sponsor a Programme' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Sponsorship formats (Templates)</h2>
          <div className="space-y-4">
            {[
              ['Cohort Sponsorship', 'Fund training materials, facilitation, and follow-up mentoring for a complete learner or cooperative cohort.'],
              ['In-Kind Equipment', 'Supply laptops, solar lighting, books, or meeting venues verified against current programme needs.'],
              ['Annual Pillar Grant', 'Provide multi-quarter operational support tied to agreed monitoring and evaluation milestones.'],
            ].map(([title, desc]) => (
              <div key={title} className="border-t border-slate-200 pt-4 space-y-1">
                <h3 className="text-base font-semibold text-[#102B46]">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#102B46] mb-6">Programme sponsorship enquiry</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.honeypot} onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Organisation name</span>
                <input required type="text" value={form.organisationName} onChange={(e) => setForm((p) => ({ ...p, organisationName: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Contact person</span>
                <input required type="text" value={form.contactName} onChange={(e) => setForm((p) => ({ ...p, contactName: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Enquiry type</span>
                <select value={form.enquiryType} onChange={(e) => setForm((p) => ({ ...p, enquiryType: e.target.value as typeof form.enquiryType }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm">
                  <option value="sponsorship">Programme sponsorship</option>
                  <option value="in_kind">In-kind contribution</option>
                  <option value="partnership">Co-funded partnership</option>
                </select>
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Programme of interest</span>
              <select value={form.programmeInterest} onChange={(e) => setForm((p) => ({ ...p, programmeInterest: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm">
                {programmes.map((pr) => (
                  <option key={pr.id} value={pr.title}>{pr.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Scope & timeline details</span>
              <textarea required rows={4} value={form.details} onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
            </label>
            {status.text && (
              <p role="status" className={`text-xs ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>{status.text}</p>
            )}
            <button type="submit" disabled={status.type === 'submitting'} className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: 'var(--brand-primary)' }}>
              {status.type === 'submitting' ? 'Submitting...' : 'Submit sponsorship enquiry'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

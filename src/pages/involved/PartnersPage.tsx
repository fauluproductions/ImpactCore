import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../../lib/firebase';
import { sponsorshipFormSchema } from '../../lib/validation';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function PartnersPage() {
  const { partners, settings } = useSite();
  const [form, setForm] = useState({
    organisationName: '',
    contactName: '',
    email: '',
    enquiryType: 'partnership' as 'sponsorship' | 'partnership' | 'in_kind',
    programmeInterest: 'Institutional Partnership',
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
    const id = safeId('part');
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
        enquiryType: 'partnership',
        programmeInterest: 'Institutional Partnership',
        details: '',
        honeypot: '',
      });
      setStatus({ type: 'ok', text: 'Your partnership enquiry has been recorded for our team.' });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not submit your enquiry right now.' });
      handleFirestoreError(err, OperationType.CREATE, `sponsorship_enquiries/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Become a Partner"
        description={`Institutional partners and partnership enquiry form for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Get Involved · Become a Partner"
        title="Collaborative alliances built for local impact"
        description="We partner with foundations, schools, health coalitions, and civic organisations. Current entries below are clearly labelled fictional demo slots."
        breadcrumbs={[{ label: 'Become a Partner' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-14 border-b border-slate-200">
        <h2 className="font-display text-2xl font-medium text-[#102B46] mb-8">
          Sample partner directory (Fictional)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner) => (
            <div key={partner.id} className="bg-[#F5F7FA] border border-slate-200 p-6 space-y-2">
              <p className="text-xs text-slate-500">{partner.sector}</p>
              <h3 className="font-display text-lg font-medium text-[#102B46]">{partner.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{partner.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl font-medium text-[#102B46] mb-2">Start a partnership conversation</h2>
        <p className="text-sm text-slate-600 mb-6">
          Outline your organisation, shared goals, and proposed collaboration model.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8">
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
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Email address</span>
            <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Proposed partnership overview</span>
            <textarea required rows={4} value={form.details} onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
          </label>
          {status.text && (
            <p role="status" className={`text-xs ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>{status.text}</p>
          )}
          <button type="submit" disabled={status.type === 'submitting'} className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: 'var(--brand-primary)' }}>
            {status.type === 'submitting' ? 'Submitting...' : 'Send partnership enquiry'}
          </button>
        </form>
      </section>
    </div>
  );
}

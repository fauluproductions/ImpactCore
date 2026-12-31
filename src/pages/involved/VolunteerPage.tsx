import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../../lib/firebase';
import { volunteerFormSchema } from '../../lib/validation';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function VolunteerPage() {
  const { programmes, settings } = useSite();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    programmeArea: programmes[0]?.title || 'Education',
    availability: '',
    experience: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = volunteerFormSchema.safeParse(form);
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    const id = safeId('vol');
    try {
      await setDoc(doc(db, 'volunteer_applications', id), {
        ...parsed.data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        programmeArea: programmes[0]?.title || 'Education',
        availability: '',
        experience: '',
        honeypot: '',
      });
      setStatus({ type: 'ok', text: 'Your volunteer application has been securely submitted for review.' });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not submit your application right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `volunteer_applications/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Volunteer"
        description={`Apply to volunteer your time and skills with ${settings.orgName}.`}
      />
      <PageBanner
        variant="split"
        kicker="Get Involved · Volunteer"
        title="Contribute your time and practical skills"
        description="Volunteers mentor learners, support cooperative clinics, and help coordinate community events under clear safeguarding guidelines."
        breadcrumbs={[{ label: 'Volunteer' }]}
        imageUrl="/src/assets/images/programme_climate_1798717492811.jpg"
        imageAlt="Community volunteers planting native seedlings"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">How volunteering works</h2>
          <ol className="space-y-4 text-sm text-slate-600">
            <li className="pb-4 border-b border-slate-200"><span className="font-mono-tabular text-[#16856B] mr-2">01.</span>Submit your areas of interest and availability below.</li>
            <li className="pb-4 border-b border-slate-200"><span className="font-mono-tabular text-[#16856B] mr-2">02.</span>Authorised staff review applications privately inside the Admin Portal.</li>
            <li className="pb-4 border-b border-slate-200"><span className="font-mono-tabular text-[#16856B] mr-2">03.</span>Selected volunteers complete orientation and safeguarding acknowledgement.</li>
          </ol>
        </div>

        <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium text-[#102B46] mb-6">Volunteer application form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.honeypot} onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Full name</span>
                <input required type="text" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Phone (optional)</span>
                <input type="text" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Availability</span>
                <input required type="text" placeholder="e.g. Saturdays, 4 hrs/week" value={form.availability} onChange={(e) => setForm((p) => ({ ...p, availability: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Programme area</span>
              <select value={form.programmeArea} onChange={(e) => setForm((p) => ({ ...p, programmeArea: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm">
                {programmes.map((pr) => (
                  <option key={pr.id} value={pr.title}>{pr.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Relevant experience or motivation</span>
              <textarea required rows={4} value={form.experience} onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
            </label>
            {status.text && (
              <p role="status" className={`text-xs ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>{status.text}</p>
            )}
            <button type="submit" disabled={status.type === 'submitting'} className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: 'var(--brand-secondary)' }}>
              {status.type === 'submitting' ? 'Submitting...' : 'Submit volunteer application'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

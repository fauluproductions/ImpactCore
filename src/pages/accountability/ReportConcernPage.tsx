import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../../lib/firebase';
import { complaintFormSchema } from '../../lib/validation';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function ReportConcernPage() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    category: 'safeguarding' as 'feedback' | 'complaint' | 'safeguarding' | 'whistleblowing',
    anonymous: true,
    reporterName: '',
    reporterContact: '',
    description: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = complaintFormSchema.safeParse(form);
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    const id = safeId('concern');
    try {
      await setDoc(doc(db, 'complaints_feedback', id), {
        category: parsed.data.category,
        anonymous: parsed.data.anonymous,
        reporterName: parsed.data.anonymous ? '' : parsed.data.reporterName,
        reporterContact: parsed.data.anonymous ? '' : parsed.data.reporterContact,
        description: parsed.data.description,
        honeypot: parsed.data.honeypot,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setForm({
        category: 'safeguarding',
        anonymous: true,
        reporterName: '',
        reporterContact: '',
        description: '',
        honeypot: '',
      });
      setStatus({
        type: 'ok',
        text: 'Your report has been saved confidentially. Access is restricted solely to verified administrators.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not submit your report right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `complaints_feedback/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Report a Concern"
        description={`Submit confidential safeguarding concerns, complaints, or feedback to ${settings.orgName}.`}
      />
      <PageBanner
        kicker="Accountability · Confidential Channel"
        title="Report a concern or share feedback"
        description="Submissions are stored with administrator-only read access enforced directly by database security rules. Anonymous reports are welcomed."
        breadcrumbs={[{ label: 'Policies', to: '/policies' }, { label: 'Report a Concern' }]}
      />

      <section className="max-w-2xl mx-auto px-6 py-16">
        <form onSubmit={handleSubmit} className="bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8 space-y-5">
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.honeypot} onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))} />
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Concern category</span>
            <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as typeof form.category }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm">
              <option value="safeguarding">Safeguarding concern</option>
              <option value="complaint">Programme complaint</option>
              <option value="whistleblowing">Financial / ethics whistleblowing</option>
              <option value="feedback">General feedback</option>
            </select>
          </label>

          <label className="flex items-center gap-2.5 text-sm text-slate-700">
            <input type="checkbox" checked={form.anonymous} onChange={(e) => setForm((p) => ({ ...p, anonymous: e.target.checked }))} className="w-4 h-4 accent-[#16856B]" />
            Submit anonymously
          </label>

          {!form.anonymous && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Your name (optional)</span>
                <input type="text" value={form.reporterName} onChange={(e) => setForm((p) => ({ ...p, reporterName: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Contact email or phone (optional)</span>
                <input type="text" value={form.reporterContact} onChange={(e) => setForm((p) => ({ ...p, reporterContact: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
              </label>
            </div>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Description of the concern or feedback</span>
            <textarea required rows={6} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm" />
          </label>

          {status.text && (
            <p role="status" className={`text-xs ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>{status.text}</p>
          )}

          <button type="submit" disabled={status.type === 'submitting'} className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: 'var(--brand-primary)' }}>
            {status.type === 'submitting' ? 'Submitting...' : 'Submit confidential report'}
          </button>
        </form>
      </section>
    </div>
  );
}

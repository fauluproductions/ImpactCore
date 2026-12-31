import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { FileText } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { db, handleFirestoreError, isSafeUrl, OperationType, safeId } from '../lib/firebase';
import { complaintFormSchema } from '../lib/validation';
import { PageMeta } from '../components/PageMeta';

export function AccountabilityPage() {
  const { documents } = useSite();
  const governanceDocs = documents.filter(
    (d) => d.category === 'Governance' || d.category === 'Financial Transparency',
  );

  const [form, setForm] = useState({
    category: 'feedback' as 'feedback' | 'complaint' | 'safeguarding' | 'whistleblowing',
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
    const id = safeId('fb');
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
        category: 'feedback',
        anonymous: true,
        reporterName: '',
        reporterContact: '',
        description: '',
        honeypot: '',
      });
      setStatus({
        type: 'ok',
        text: 'Your submission has been recorded confidentially. Only authorised administrators can review this queue.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not submit your report right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `complaints_feedback/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Accountability"
        description="Privacy policy, safeguarding commitment, financial transparency, governance documents, and confidential complaints channel."
      />

      <section className="border-b border-slate-200/80 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-4">
          <p className="text-xs font-medium text-[#16856B]">Accountability & trust</p>
          <h1
            className="font-display text-4xl sm:text-5xl font-medium max-w-3xl leading-tight"
            style={{ color: 'var(--brand-primary)' }}
          >
            Policies, transparency, and safe feedback channels
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            Replace these baseline template policies with legally reviewed documents tailored to
            your jurisdiction before publishing publicly.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-b border-slate-200/80 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Privacy policy summary</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Personal data submitted through contact, volunteer, partnership, or pledge forms is
            stored solely for responding to your request. Public visitors cannot read submitted
            records, and beneficiary information is never exposed on public endpoints.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Safeguarding policy summary</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Community programmes operate under a zero-tolerance commitment against abuse,
            exploitation, harassment, and discrimination. Concerns raised through the confidential
            channel below are restricted exclusively to verified administrators.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-b border-slate-200/80">
        <h2 className="font-display text-2xl font-medium text-[#102B46] mb-8">
          Governance documents & financial transparency
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {governanceDocs.map((docItem) => (
            <div key={docItem.id} className="border border-slate-200 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  {docItem.category} · {docItem.year}
                </p>
                <h3 className="font-display text-lg font-medium text-[#102B46]">{docItem.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{docItem.summary}</p>
              </div>
              {isSafeUrl(docItem.downloadUrl) ? (
                <a
                  href={docItem.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#16856B] hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  Download {docItem.fileFormat}
                </a>
              ) : (
                <p className="text-xs text-slate-500">Upload approved PDF link in Admin Portal</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="complaints" className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="max-w-2xl bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#16856B]">Confidential channel</p>
            <h2 className="font-display text-2xl font-medium text-[#102B46]">
              Complaints, safeguarding & feedback
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Submit feedback or report a concern anonymously or with contact details. Access is
              enforced server-side exclusively for verified administrators.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={form.honeypot}
              onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))}
            />
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Submission category</span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    category: e.target.value as typeof form.category,
                  }))
                }
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              >
                <option value="feedback">General feedback</option>
                <option value="complaint">Programme complaint</option>
                <option value="safeguarding">Safeguarding concern</option>
                <option value="whistleblowing">Financial / ethics whistleblowing</option>
              </select>
            </label>

            <label className="flex items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.anonymous}
                onChange={(e) => setForm((p) => ({ ...p, anonymous: e.target.checked }))}
                className="w-4 h-4 accent-[#16856B]"
              />
              Submit anonymously
            </label>

            {!form.anonymous && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Name (optional)</span>
                  <input
                    type="text"
                    value={form.reporterName}
                    onChange={(e) => setForm((p) => ({ ...p, reporterName: e.target.value }))}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Email or phone (optional)</span>
                  <input
                    type="text"
                    value={form.reporterContact}
                    onChange={(e) => setForm((p) => ({ ...p, reporterContact: e.target.value }))}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                  />
                </label>
              </div>
            )}

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Details</span>
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              />
            </label>

            {status.text && (
              <p role="status" className={`text-xs ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>
                {status.text}
              </p>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {status.type === 'submitting' ? 'Submitting...' : 'Submit confidentially'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

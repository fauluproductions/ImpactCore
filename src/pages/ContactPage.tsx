import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { db, handleFirestoreError, isSafeUrl, OperationType, safeId } from '../lib/firebase';
import { contactFormSchema } from '../lib/validation';
import { PageBanner } from '../components/PageBanner';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(form);
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    const id = safeId('msg');
    try {
      await setDoc(doc(db, 'contact_messages', id), {
        ...parsed.data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setForm({ fullName: '', email: '', subject: '', message: '', honeypot: '' });
      setStatus({
        type: 'ok',
        text: 'Thank you for reaching out. Your message has been stored securely for review by our team.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not send your message right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `contact_messages/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Contact"
        description={`Contact ${settings.orgName} — send an enquiry, find office details, or book a meeting.`}
      />

      <PageBanner
        kicker="Contact Us"
        title="Connect with the secretariat"
        description="For general enquiries, programme coordination, or press requests, submit the form below or use the verified office channels."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-5 text-sm">
            <div className="flex gap-3 pb-4 border-b border-slate-200">
              <MapPin className="w-4 h-4 text-[#16856B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#102B46]">Office address</p>
                <p className="text-slate-600 mt-0.5">{settings.physicalAddress}</p>
              </div>
            </div>
            <div className="flex gap-3 pb-4 border-b border-slate-200">
              <Mail className="w-4 h-4 text-[#16856B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#102B46]">Email</p>
                <p className="text-slate-600 mt-0.5">{settings.contactEmail}</p>
              </div>
            </div>
            <div className="flex gap-3 pb-4 border-b border-slate-200">
              <Phone className="w-4 h-4 text-[#16856B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#102B46]">Telephone</p>
                <p className="text-slate-600 font-mono-tabular mt-0.5">{settings.contactPhone}</p>
                <p className="text-xs text-slate-500 mt-1">{settings.officeHours}</p>
              </div>
            </div>
          </div>

          {isSafeUrl(settings.calendlyUrl) && (
            <div className="bg-[#F5F7FA] border border-slate-200 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#102B46]">
                <Calendar className="w-4 h-4 text-[#16856B]" />
                Schedule a briefing
              </div>
              <p className="text-xs text-slate-600">
                Book an introductory call directly using our scheduling calendar.
              </p>
              <a
                href={settings.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-[#16856B] hover:underline pt-1"
              >
                Open booking calendar
              </a>
            </div>
          )}

          {/* Low-bandwidth friendly location card */}
          <div className="border border-slate-200 bg-[#F5F7FA] p-5 space-y-3">
            <p className="text-xs font-semibold text-[#102B46]">Location map preview</p>
            <div className="aspect-[16/9] bg-[#102B46]/5 border border-slate-200 flex flex-col items-center justify-center p-6 text-center space-y-2">
              <MapPin className="w-6 h-6 text-[#16856B]" />
              <p className="text-sm font-medium text-[#102B46]">{settings.physicalAddress}</p>
              <p className="text-xs text-slate-500">
                Embed a verified map link in production once your live office coordinates are confirmed.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8 h-fit">
          <h2 className="font-display text-2xl font-medium text-[#102B46] mb-6">Send a message</h2>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Full name</span>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Subject</span>
              <input
                required
                type="text"
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Message</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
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
              {status.type === 'submitting' ? 'Sending...' : 'Send message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../../lib/firebase';
import { donationPledgeSchema } from '../../lib/validation';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

export function DonatePage() {
  const { settings, programmes } = useSite();
  const [form, setForm] = useState({
    donorName: '',
    email: '',
    method: 'mpesa' as 'mpesa' | 'bank_transfer' | 'paypal' | 'sponsorship' | 'in_kind',
    currency: 'KES',
    amount: '',
    programmeDesignation: 'General Community Fund',
    notes: '',
    honeypot: '',
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const numericAmount = form.method === 'in_kind' ? 0 : Number(form.amount || 0);
    const parsed = donationPledgeSchema.safeParse({
      donorName: form.donorName,
      email: form.email,
      method: form.method,
      currency: form.currency,
      amount: numericAmount,
      programmeDesignation: form.programmeDesignation,
      notes: form.notes,
      honeypot: form.honeypot,
    });
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    const id = safeId('pledge');
    try {
      await setDoc(doc(db, 'donation_pledges', id), {
        ...parsed.data,
        status: settings.paymentsEnabled ? 'pledged_unverified' : 'awaiting_integration',
        createdAt: serverTimestamp(),
      });
      setForm({
        donorName: '',
        email: '',
        method: 'mpesa',
        currency: 'KES',
        amount: '',
        programmeDesignation: 'General Community Fund',
        notes: '',
        honeypot: '',
      });
      setStatus({
        type: 'ok',
        text: 'Pledge enquiry recorded. No online payment has been charged because live payment processing stays disabled until verified gateways are configured.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: 'Could not record your pledge right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `donation_pledges/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Donate"
        description={`Configurable M-PESA, bank transfer, PayPal, sponsorship, and in-kind giving options for ${settings.orgName}.`}
      />
      <PageBanner
        variant="navy"
        kicker="Support Community Work · Payments Disabled in Demo"
        title="Transparent giving options built for trust"
        description="Online payment processing remains disabled until verified gateway credentials are connected and tested. Register a pledge or giving enquiry safely below."
        breadcrumbs={[{ label: 'Donate' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Configured giving channels</h2>
          <dl className="space-y-4 text-sm">
            <div className="pb-4 border-b border-slate-200">
              <dt className="font-semibold text-[#102B46]">M-PESA</dt>
              <dd className="text-slate-600 mt-1">{settings.mpesaPaybill}</dd>
            </div>
            <div className="pb-4 border-b border-slate-200">
              <dt className="font-semibold text-[#102B46]">Bank transfer</dt>
              <dd className="text-slate-600 mt-1">{settings.bankDetails}</dd>
            </div>
            <div className="pb-4 border-b border-slate-200">
              <dt className="font-semibold text-[#102B46]">PayPal</dt>
              <dd className="text-slate-600 mt-1">
                {settings.paypalEmail || 'Not configured yet (set inside Admin Branding Settings)'}
              </dd>
            </div>
            <div className="pb-4 border-b border-slate-200">
              <dt className="font-semibold text-[#102B46]">Programme sponsorship</dt>
              <dd className="text-slate-600 mt-1">
                Interested in funding an entire cohort or hub?{' '}
                <Link to="/sponsor" className="text-[#16856B] hover:underline">
                  Visit Sponsor a Programme
                </Link>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[#102B46]">Financial transparency</dt>
              <dd className="text-slate-600 mt-1">
                <Link to="/resources/annual-reports" className="text-[#16856B] hover:underline">
                  Review annual report slots
                </Link>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8 h-fit">
          <h2 className="font-display text-2xl font-medium text-[#102B46] mb-1">
            Register a donation pledge or intent
          </h2>
          <p className="text-xs text-slate-600 mb-6">
            Status: {settings.paymentsEnabled ? 'Manual verification enabled' : 'Payment capture disabled until live integration'}.
          </p>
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
                <span className="text-xs font-medium text-slate-700">Name or organisation</span>
                <input required type="text" value={form.donorName} onChange={(e) => setForm((p) => ({ ...p, donorName: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Method</span>
                <select value={form.method} onChange={(e) => setForm((p) => ({ ...p, method: e.target.value as typeof form.method }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]">
                  <option value="mpesa">M-PESA</option>
                  <option value="bank_transfer">Bank transfer</option>
                  <option value="paypal">PayPal</option>
                  <option value="sponsorship">Sponsorship</option>
                  <option value="in_kind">In-kind contribution</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Currency</span>
                <select value={form.currency} onChange={(e) => setForm((p) => ({ ...p, currency: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]">
                  <option value="KES">KES</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Estimated amount</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  disabled={form.method === 'in_kind'}
                  value={form.method === 'in_kind' ? '' : form.amount}
                  onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                  placeholder={form.method === 'in_kind' ? 'N/A' : '0'}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm disabled:bg-slate-100 focus:outline-none focus:border-[#16856B]"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Programme designation</span>
              <select value={form.programmeDesignation} onChange={(e) => setForm((p) => ({ ...p, programmeDesignation: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]">
                <option value="General Community Fund">General Community Fund</option>
                {programmes.map((pr) => (
                  <option key={pr.id} value={pr.title}>{pr.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Notes (optional)</span>
              <textarea rows={3} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]" />
            </label>
            {status.text && (
              <p role="status" className={`text-xs leading-relaxed ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>
                {status.text}
              </p>
            )}
            <button type="submit" disabled={status.type === 'submitting'} className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: 'var(--brand-primary)' }}>
              {status.type === 'submitting' ? 'Saving...' : 'Submit pledge enquiry'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

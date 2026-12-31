import React, { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../context/SiteContext';
import { db, handleFirestoreError, OperationType, safeId } from '../lib/firebase';
import {
  donationPledgeSchema,
  sponsorshipFormSchema,
  volunteerFormSchema,
} from '../lib/validation';
import { PageMeta } from '../components/PageMeta';

export function GetInvolvedPage() {
  const { settings, programmes } = useSite();

  // Donation Pledge State (No live payment simulation)
  const [donationForm, setDonationForm] = useState({
    donorName: '',
    email: '',
    method: 'mpesa' as 'mpesa' | 'bank_transfer' | 'paypal' | 'sponsorship' | 'in_kind',
    currency: 'KES',
    amount: '',
    programmeDesignation: 'General Community Fund',
    notes: '',
    honeypot: '',
  });
  const [donationStatus, setDonationStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Volunteer Application State
  const [volForm, setVolForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    programmeArea: programmes[0]?.title || 'Education and Digital Skills',
    availability: '',
    experience: '',
    honeypot: '',
  });
  const [volStatus, setVolStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Sponsorship / Partnership State
  const [sponForm, setSponForm] = useState({
    organisationName: '',
    contactName: '',
    email: '',
    enquiryType: 'sponsorship' as 'sponsorship' | 'partnership' | 'in_kind',
    programmeInterest: programmes[0]?.title || 'General Collaboration',
    details: '',
    honeypot: '',
  });
  const [sponStatus, setSponStatus] = useState<{ type: 'idle' | 'submitting' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  async function submitDonationPledge(e: React.FormEvent) {
    e.preventDefault();
    const numericAmount = donationForm.method === 'in_kind' ? 0 : Number(donationForm.amount || 0);
    const parsed = donationPledgeSchema.safeParse({
      donorName: donationForm.donorName,
      email: donationForm.email,
      method: donationForm.method,
      currency: donationForm.currency,
      amount: numericAmount,
      programmeDesignation: donationForm.programmeDesignation,
      notes: donationForm.notes,
      honeypot: donationForm.honeypot,
    });
    if (!parsed.success) {
      setDonationStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setDonationStatus({ type: 'submitting', text: '' });
    const id = safeId('pledge');
    try {
      await setDoc(doc(db, 'donation_pledges', id), {
        ...parsed.data,
        status: settings.paymentsEnabled ? 'pledged_unverified' : 'awaiting_integration',
        createdAt: serverTimestamp(),
      });
      setDonationForm({
        donorName: '',
        email: '',
        method: 'mpesa',
        currency: 'KES',
        amount: '',
        programmeDesignation: 'General Community Fund',
        notes: '',
        honeypot: '',
      });
      setDonationStatus({
        type: 'ok',
        text: 'Pledge enquiry recorded. No online payment has been charged because live payment processing is disabled until verified credentials are connected.',
      });
    } catch (err) {
      setDonationStatus({ type: 'err', text: 'Could not save your pledge right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `donation_pledges/${id}`);
    }
  }

  async function submitVolunteer(e: React.FormEvent) {
    e.preventDefault();
    const parsed = volunteerFormSchema.safeParse(volForm);
    if (!parsed.success) {
      setVolStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setVolStatus({ type: 'submitting', text: '' });
    const id = safeId('vol');
    try {
      await setDoc(doc(db, 'volunteer_applications', id), {
        ...parsed.data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setVolForm({
        fullName: '',
        email: '',
        phone: '',
        programmeArea: programmes[0]?.title || 'Education and Digital Skills',
        availability: '',
        experience: '',
        honeypot: '',
      });
      setVolStatus({ type: 'ok', text: 'Thank you. Your volunteer application has been securely recorded for review.' });
    } catch (err) {
      setVolStatus({ type: 'err', text: 'Could not submit your application right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `volunteer_applications/${id}`);
    }
  }

  async function submitSponsorship(e: React.FormEvent) {
    e.preventDefault();
    const parsed = sponsorshipFormSchema.safeParse(sponForm);
    if (!parsed.success) {
      setSponStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Please check your input.' });
      return;
    }
    setSponStatus({ type: 'submitting', text: '' });
    const id = safeId('spon');
    try {
      await setDoc(doc(db, 'sponsorship_enquiries', id), {
        ...parsed.data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setSponForm({
        organisationName: '',
        contactName: '',
        email: '',
        enquiryType: 'sponsorship',
        programmeInterest: programmes[0]?.title || 'General Collaboration',
        details: '',
        honeypot: '',
      });
      setSponStatus({ type: 'ok', text: 'Thank you. Your partnership enquiry has been logged for our team.' });
    } catch (err) {
      setSponStatus({ type: 'err', text: 'Could not submit your enquiry right now. Please try again.' });
      handleFirestoreError(err, OperationType.CREATE, `sponsorship_enquiries/${id}`);
    }
  }

  return (
    <div className="bg-white">
      <PageMeta
        title="Get Involved"
        description="Configurable donation instructions, volunteer applications, partnership enquiries, programme sponsorship, and opportunities."
      />

      <section className="border-b border-slate-200/80 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-4">
          <p className="text-xs font-medium text-[#16856B]">Get involved</p>
          <h1
            className="font-display text-4xl sm:text-5xl font-medium max-w-3xl leading-tight"
            style={{ color: 'var(--brand-primary)' }}
          >
            Support community programmes with clarity and trust
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            Contribute time, technical expertise, institutional partnership, or in-kind supplies.
            Online payment capture stays disabled until genuine payment gateways are configured and
            tested.
          </p>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-b border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#16856B]">Giving options</p>
              <h2 className="font-display text-3xl font-medium text-[#102B46]">
                Donation channels (Payments disabled in demo)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                ImpactCore never simulates payment confirmations. Records submitted here are saved
                strictly as unverified pledges or enquiries awaiting manual confirmation or live
                gateway integration.
              </p>
            </div>

            <dl className="space-y-4 text-sm pt-2">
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
                  {settings.paypalEmail || 'Not configured yet (set inside Admin Branding & Donations Settings)'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#102B46]">In-kind & programme sponsorship</dt>
                <dd className="text-slate-600 mt-1">
                  Register equipment, training venue, or grant enquiries using the pledge or
                  partnership forms on this page.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-medium text-[#102B46] mb-2">
              Register a donation pledge or intent
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Status: {settings.paymentsEnabled ? 'Manual verification active' : 'Live payment processing disabled until configured'}.
            </p>
            <form onSubmit={submitDonationPledge} className="space-y-4">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                value={donationForm.honeypot}
                onChange={(e) => setDonationForm((p) => ({ ...p, honeypot: e.target.value }))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Name or organisation</span>
                  <input
                    required
                    type="text"
                    value={donationForm.donorName}
                    onChange={(e) => setDonationForm((p) => ({ ...p, donorName: e.target.value }))}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Email address</span>
                  <input
                    required
                    type="email"
                    value={donationForm.email}
                    onChange={(e) => setDonationForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Preferred method</span>
                  <select
                    value={donationForm.method}
                    onChange={(e) =>
                      setDonationForm((p) => ({
                        ...p,
                        method: e.target.value as typeof donationForm.method,
                      }))
                    }
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                  >
                    <option value="mpesa">M-PESA</option>
                    <option value="bank_transfer">Bank transfer</option>
                    <option value="paypal">PayPal</option>
                    <option value="sponsorship">Sponsorship</option>
                    <option value="in_kind">In-kind contribution</option>
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-slate-700">Currency</span>
                  <select
                    value={donationForm.currency}
                    onChange={(e) => setDonationForm((p) => ({ ...p, currency: e.target.value }))}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                  >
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
                    disabled={donationForm.method === 'in_kind'}
                    value={donationForm.method === 'in_kind' ? '' : donationForm.amount}
                    onChange={(e) => setDonationForm((p) => ({ ...p, amount: e.target.value }))}
                    placeholder={donationForm.method === 'in_kind' ? 'N/A' : '0'}
                    className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] disabled:bg-slate-100 focus:outline-none focus:border-[#16856B]"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Programme designation</span>
                <select
                  value={donationForm.programmeDesignation}
                  onChange={(e) => setDonationForm((p) => ({ ...p, programmeDesignation: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                >
                  <option value="General Community Fund">General Community Fund</option>
                  {programmes.map((pr) => (
                    <option key={pr.id} value={pr.title}>{pr.title}</option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Notes (optional)</span>
                <textarea
                  rows={2}
                  value={donationForm.notes}
                  onChange={(e) => setDonationForm((p) => ({ ...p, notes: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm text-[#102B46] focus:outline-none focus:border-[#16856B]"
                />
              </label>

              {donationStatus.text && (
                <p
                  role="status"
                  className={`text-xs leading-relaxed ${
                    donationStatus.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'
                  }`}
                >
                  {donationStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={donationStatus.type === 'submitting'}
                className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                {donationStatus.type === 'submitting' ? 'Saving...' : 'Submit pledge enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Volunteer & Partnership Forms */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 border-b border-slate-200/80">
        <div id="volunteer" className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#16856B]">Volunteer</p>
            <h2 className="font-display text-3xl font-medium text-[#102B46]">Volunteer application</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your availability and areas of strength. Applications are visible exclusively to
              authorised team members inside the administration dashboard.
            </p>
          </div>
          <form onSubmit={submitVolunteer} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={volForm.honeypot}
              onChange={(e) => setVolForm((p) => ({ ...p, honeypot: e.target.value }))}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Full name</span>
                <input
                  required
                  type="text"
                  value={volForm.fullName}
                  onChange={(e) => setVolForm((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input
                  required
                  type="email"
                  value={volForm.email}
                  onChange={(e) => setVolForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Phone (optional)</span>
                <input
                  type="text"
                  value={volForm.phone}
                  onChange={(e) => setVolForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Availability</span>
                <input
                  required
                  type="text"
                  placeholder="e.g. Weekends, 4 hrs/week"
                  value={volForm.availability}
                  onChange={(e) => setVolForm((p) => ({ ...p, availability: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Programme area of interest</span>
              <select
                value={volForm.programmeArea}
                onChange={(e) => setVolForm((p) => ({ ...p, programmeArea: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              >
                {programmes.map((pr) => (
                  <option key={pr.id} value={pr.title}>{pr.title}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Experience or motivation</span>
              <textarea
                required
                rows={4}
                value={volForm.experience}
                onChange={(e) => setVolForm((p) => ({ ...p, experience: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              />
            </label>
            {volStatus.text && (
              <p role="status" className={`text-xs ${volStatus.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>
                {volStatus.text}
              </p>
            )}
            <button
              type="submit"
              disabled={volStatus.type === 'submitting'}
              className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
              style={{ backgroundColor: 'var(--brand-secondary)' }}
            >
              {volStatus.type === 'submitting' ? 'Submitting...' : 'Submit volunteer application'}
            </button>
          </form>
        </div>

        <div id="partner" className="space-y-6">
          <div id="sponsor" className="space-y-2">
            <p className="text-xs font-medium text-[#16856B]">Partnerships & sponsorship</p>
            <h2 className="font-display text-3xl font-medium text-[#102B46]">Partner or sponsor a programme</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Reach out for institutional collaborations, corporate social investment, programme
              sponsorship, or equipment/in-kind donations.
            </p>
          </div>
          <form onSubmit={submitSponsorship} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={sponForm.honeypot}
              onChange={(e) => setSponForm((p) => ({ ...p, honeypot: e.target.value }))}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Organisation name</span>
                <input
                  required
                  type="text"
                  value={sponForm.organisationName}
                  onChange={(e) => setSponForm((p) => ({ ...p, organisationName: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Contact person</span>
                <input
                  required
                  type="text"
                  value={sponForm.contactName}
                  onChange={(e) => setSponForm((p) => ({ ...p, contactName: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Email address</span>
                <input
                  required
                  type="email"
                  value={sponForm.email}
                  onChange={(e) => setSponForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Enquiry type</span>
                <select
                  value={sponForm.enquiryType}
                  onChange={(e) =>
                    setSponForm((p) => ({
                      ...p,
                      enquiryType: e.target.value as typeof sponForm.enquiryType,
                    }))
                  }
                  className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
                >
                  <option value="sponsorship">Programme sponsorship</option>
                  <option value="partnership">Institutional partnership</option>
                  <option value="in_kind">In-kind contribution</option>
                </select>
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Programme interest</span>
              <input
                type="text"
                value={sponForm.programmeInterest}
                onChange={(e) => setSponForm((p) => ({ ...p, programmeInterest: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Overview of proposed collaboration</span>
              <textarea
                required
                rows={4}
                value={sponForm.details}
                onChange={(e) => setSponForm((p) => ({ ...p, details: e.target.value }))}
                className="w-full bg-white border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#16856B]"
              />
            </label>
            {sponStatus.text && (
              <p role="status" className={`text-xs ${sponStatus.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>
                {sponStatus.text}
              </p>
            )}
            <button
              type="submit"
              disabled={sponStatus.type === 'submitting'}
              className="px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {sponStatus.type === 'submitting' ? 'Submitting...' : 'Send partnership enquiry'}
            </button>
          </form>
        </div>
      </section>

      {/* Careers & Opportunities */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="border border-slate-200 bg-[#F5F7FA] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-medium text-[#102B46]">
              Careers and opportunities
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              There are currently no open paid vacancies listed for the demonstration organisation.
              Publish verified roles, fellowships, and procurement tenders in the News & Resources
              module whenever recruitment opens.
            </p>
          </div>
          <a
            href="#volunteer"
            className="text-sm font-semibold text-[#16856B] hover:underline whitespace-nowrap"
          >
            Submit general interest
          </a>
        </div>
      </section>
    </div>
  );
}

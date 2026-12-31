import React, { useEffect, useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { siteSettingsSchema } from '../../lib/validation';
import type { SiteSettings, TypographyPreset } from '../../types/domain';

export function AdminSettingsPanel({ focusSection = 'branding' }: { focusSection?: 'branding' | 'seo' }) {
  const { settings, updateSiteSettings, isAdmin } = useSite();
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [status, setStatus] = useState<{ type: 'idle' | 'saving' | 'ok' | 'err'; text: string }>({
    type: 'idle',
    text: '',
  });

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!isAdmin) return;
    const parsed = siteSettingsSchema.safeParse(draft);
    if (!parsed.success) {
      setStatus({ type: 'err', text: parsed.error.issues[0]?.message || 'Check your inputs.' });
      return;
    }
    setStatus({ type: 'saving', text: '' });
    try {
      await updateSiteSettings(parsed.data as SiteSettings);
      setStatus({ type: 'ok', text: 'Settings saved and applied across the public website.' });
    } catch {
      setStatus({ type: 'err', text: 'Failed to save settings. Confirm your admin role and valid URLs.' });
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#102B46]">
            {focusSection === 'seo' ? 'SEO & metadata settings' : 'Organisation branding & settings'}
          </h2>
          <p className="text-sm text-slate-600">
            Changes saved here automatically update headers, theme colors, typography, footer, and donation instructions.
          </p>
        </div>
        {isAdmin && (
          <button
            type="submit"
            disabled={status.type === 'saving'}
            className="px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 disabled:opacity-60"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            {status.type === 'saving' ? 'Saving...' : 'Save settings'}
          </button>
        )}
      </div>

      {!isAdmin && (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 px-4 py-3">
          Read-only view: Only administrators can modify global branding, SEO, and donation settings.
        </p>
      )}

      {status.text && (
        <p role="status" className={`text-sm ${status.type === 'ok' ? 'text-[#16856B]' : 'text-red-700'}`}>
          {status.text}
        </p>
      )}

      {focusSection === 'seo' ? (
        <div className="space-y-4 bg-white border border-slate-200 p-6">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Default SEO title (30–60 chars recommended)</span>
            <input
              disabled={!isAdmin}
              type="text"
              value={draft.seoTitle}
              onChange={(e) => setDraft((p) => ({ ...p, seoTitle: e.target.value }))}
              className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Default meta description (120–160 chars recommended)</span>
            <textarea
              disabled={!isAdmin}
              rows={3}
              value={draft.seoDescription}
              onChange={(e) => setDraft((p) => ({ ...p, seoDescription: e.target.value }))}
              className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-slate-700">Registration label / legal ID</span>
            <input
              disabled={!isAdmin}
              type="text"
              value={draft.registrationLabel}
              onChange={(e) => setDraft((p) => ({ ...p, registrationLabel: e.target.value }))}
              className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
            />
          </label>
        </div>
      ) : (
        <>
          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#102B46] pb-2 border-b border-slate-100">Identity & typography</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1 sm:col-span-2">
                <span className="text-xs font-medium text-slate-700">Organisation name</span>
                <input
                  disabled={!isAdmin}
                  required
                  type="text"
                  value={draft.orgName}
                  onChange={(e) => setDraft((p) => ({ ...p, orgName: e.target.value }))}
                  className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Abbreviation</span>
                <input
                  disabled={!isAdmin}
                  required
                  type="text"
                  value={draft.orgAbbreviation}
                  onChange={(e) => setDraft((p) => ({ ...p, orgAbbreviation: e.target.value }))}
                  className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Hero tagline</span>
              <input
                disabled={!isAdmin}
                type="text"
                value={draft.tagline}
                onChange={(e) => setDraft((p) => ({ ...p, tagline: e.target.value }))}
                className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Demonstration notice</span>
              <input
                disabled={!isAdmin}
                type="text"
                value={draft.demoNotice}
                onChange={(e) => setDraft((p) => ({ ...p, demoNotice: e.target.value }))}
                className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Primary color</span>
                <div className="flex items-center gap-2">
                  <input
                    disabled={!isAdmin}
                    type="color"
                    value={draft.primaryColor}
                    onChange={(e) => setDraft((p) => ({ ...p, primaryColor: e.target.value }))}
                    className="w-9 h-9 border border-slate-300"
                  />
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={draft.primaryColor}
                    onChange={(e) => setDraft((p) => ({ ...p, primaryColor: e.target.value }))}
                    className="w-full border border-slate-300 px-2 py-2 text-xs font-mono-tabular disabled:bg-slate-50"
                  />
                </div>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Secondary color</span>
                <div className="flex items-center gap-2">
                  <input
                    disabled={!isAdmin}
                    type="color"
                    value={draft.secondaryColor}
                    onChange={(e) => setDraft((p) => ({ ...p, secondaryColor: e.target.value }))}
                    className="w-9 h-9 border border-slate-300"
                  />
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={draft.secondaryColor}
                    onChange={(e) => setDraft((p) => ({ ...p, secondaryColor: e.target.value }))}
                    className="w-full border border-slate-300 px-2 py-2 text-xs font-mono-tabular disabled:bg-slate-50"
                  />
                </div>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Accent color</span>
                <div className="flex items-center gap-2">
                  <input
                    disabled={!isAdmin}
                    type="color"
                    value={draft.accentColor}
                    onChange={(e) => setDraft((p) => ({ ...p, accentColor: e.target.value }))}
                    className="w-9 h-9 border border-slate-300"
                  />
                  <input
                    disabled={!isAdmin}
                    type="text"
                    value={draft.accentColor}
                    onChange={(e) => setDraft((p) => ({ ...p, accentColor: e.target.value }))}
                    className="w-full border border-slate-300 px-2 py-2 text-xs font-mono-tabular disabled:bg-slate-50"
                  />
                </div>
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Typography</span>
                <select
                  disabled={!isAdmin}
                  value={draft.typographyPreset}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, typographyPreset: e.target.value as TypographyPreset }))
                  }
                  className="w-full border border-slate-300 px-2 py-2 text-sm disabled:bg-slate-50"
                >
                  <option value="editorial">Editorial (Fraunces + Jakarta)</option>
                  <option value="modern">Modern Sans</option>
                  <option value="classic">Classic Serif</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Logo URL (optional)</span>
                <input
                  disabled={!isAdmin}
                  type="text"
                  placeholder="https://..."
                  value={draft.logoUrl}
                  onChange={(e) => setDraft((p) => ({ ...p, logoUrl: e.target.value }))}
                  className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Favicon URL (optional)</span>
                <input
                  disabled={!isAdmin}
                  type="text"
                  placeholder="https://..."
                  value={draft.faviconUrl}
                  onChange={(e) => setDraft((p) => ({ ...p, faviconUrl: e.target.value }))}
                  className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50"
                />
              </label>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#102B46] pb-2 border-b border-slate-100">Contact, social & footer</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Public email</span>
                <input disabled={!isAdmin} type="text" value={draft.contactEmail} onChange={(e) => setDraft((p) => ({ ...p, contactEmail: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Phone number</span>
                <input disabled={!isAdmin} type="text" value={draft.contactPhone} onChange={(e) => setDraft((p) => ({ ...p, contactPhone: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Physical address</span>
                <input disabled={!isAdmin} type="text" value={draft.physicalAddress} onChange={(e) => setDraft((p) => ({ ...p, physicalAddress: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Office hours</span>
                <input disabled={!isAdmin} type="text" value={draft.officeHours} onChange={(e) => setDraft((p) => ({ ...p, officeHours: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Calendly booking URL (optional)</span>
                <input disabled={!isAdmin} type="text" value={draft.calendlyUrl} onChange={(e) => setDraft((p) => ({ ...p, calendlyUrl: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">LinkedIn URL</span>
                <input disabled={!isAdmin} type="text" value={draft.socialLinkedIn} onChange={(e) => setDraft((p) => ({ ...p, socialLinkedIn: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">Facebook URL</span>
                <input disabled={!isAdmin} type="text" value={draft.socialFacebook} onChange={(e) => setDraft((p) => ({ ...p, socialFacebook: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-700">X / Twitter URL</span>
                <input disabled={!isAdmin} type="text" value={draft.socialX} onChange={(e) => setDraft((p) => ({ ...p, socialX: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Footer summary</span>
              <textarea disabled={!isAdmin} rows={2} value={draft.footerSummary} onChange={(e) => setDraft((p) => ({ ...p, footerSummary: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
            </label>
          </div>

          <div className="bg-white border border-slate-200 p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#102B46] pb-2 border-b border-slate-100">Donation methods</h3>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">M-PESA Paybill / Till instructions</span>
              <input disabled={!isAdmin} type="text" value={draft.mpesaPaybill} onChange={(e) => setDraft((p) => ({ ...p, mpesaPaybill: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">Bank transfer instructions</span>
              <textarea disabled={!isAdmin} rows={2} value={draft.bankDetails} onChange={(e) => setDraft((p) => ({ ...p, bankDetails: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700">PayPal recipient email</span>
              <input disabled={!isAdmin} type="text" value={draft.paypalEmail} onChange={(e) => setDraft((p) => ({ ...p, paypalEmail: e.target.value }))} className="w-full border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-50" />
            </label>
            <label className="flex items-center gap-2.5 text-sm text-slate-700 pt-1">
              <input
                disabled={!isAdmin}
                type="checkbox"
                checked={draft.paymentsEnabled}
                onChange={(e) => setDraft((p) => ({ ...p, paymentsEnabled: e.target.checked }))}
                className="w-4 h-4 accent-[#16856B]"
              />
              Enable verified manual donation instructions (keep unchecked until gateways are tested)
            </label>
          </div>
        </>
      )}
    </form>
  );
}

import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Calendar,
  FileText,
  HandHeart,
  History,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Palette,
  Search,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageMeta } from '../components/PageMeta';
import { AdminSettingsPanel } from '../components/admin/AdminSettingsPanel';
import { AdminContentManager } from '../components/admin/AdminContentManager';
import { AdminSubmissionsPanel } from '../components/admin/AdminSubmissionsPanel';
import { AdminGovernancePanel } from '../components/admin/AdminGovernancePanel';

type AdminTab =
  | 'overview'
  | 'programmes'
  | 'posts'
  | 'events'
  | 'team'
  | 'partners'
  | 'indicators'
  | 'documents'
  | 'media'
  | 'contact_messages'
  | 'volunteer_applications'
  | 'sponsorship_enquiries'
  | 'donation_pledges'
  | 'complaints_feedback'
  | 'roles'
  | 'audit'
  | 'branding'
  | 'seo';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [{ id: 'overview' as AdminTab, label: 'Overview', icon: LayoutDashboard }],
  },
  {
    label: 'Website content',
    items: [
      { id: 'programmes' as AdminTab, label: 'Programmes', icon: BookOpen },
      { id: 'posts' as AdminTab, label: 'News & blog', icon: FileText },
      { id: 'events' as AdminTab, label: 'Events', icon: Calendar },
      { id: 'team' as AdminTab, label: 'Team & board', icon: Users },
      { id: 'partners' as AdminTab, label: 'Partners', icon: Building2 },
      { id: 'indicators' as AdminTab, label: 'Impact metrics', icon: TrendingUp },
      { id: 'documents' as AdminTab, label: 'Documents', icon: FileText },
      { id: 'media' as AdminTab, label: 'Media library', icon: ImageIcon },
    ],
  },
  {
    label: 'Inbox & records',
    items: [
      { id: 'contact_messages' as AdminTab, label: 'Contact messages', icon: Inbox },
      { id: 'volunteer_applications' as AdminTab, label: 'Volunteers', icon: UserCheck },
      { id: 'sponsorship_enquiries' as AdminTab, label: 'Sponsorships', icon: HandHeart },
      { id: 'donation_pledges' as AdminTab, label: 'Donation records', icon: HandHeart },
      { id: 'complaints_feedback' as AdminTab, label: 'Safeguarding', icon: ShieldCheck },
    ],
  },
  {
    label: 'Administration',
    items: [
      { id: 'branding' as AdminTab, label: 'Branding settings', icon: Palette },
      { id: 'seo' as AdminTab, label: 'SEO settings', icon: Search },
      { id: 'roles' as AdminTab, label: 'Users & roles', icon: Users },
      { id: 'audit' as AdminTab, label: 'Audit logs', icon: History },
    ],
  },
];

export function AdminPage() {
  const site = useSite();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [seedMessage, setSeedMessage] = useState('');

  if (!site.authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] text-sm text-slate-600">
        Checking authentication...
      </div>
    );
  }

  if (!site.user || !site.isStaff) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col lg:flex-row">
      <PageMeta title="Administration Portal" />

      {/* Sidebar */}
      <aside className="lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-200 space-y-1">
          <p className="font-display text-lg font-semibold text-[#102B46] truncate">
            {site.settings.orgAbbreviation} Admin
          </p>
          <p className="text-xs text-slate-500 capitalize">Role: {site.role}</p>
        </div>

        <nav className="p-3 space-y-5 overflow-x-auto lg:overflow-y-auto flex-1">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 text-[11px] font-semibold text-slate-400">{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-left transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#102B46] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-[#102B46]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2 text-xs">
          <p className="text-slate-600 truncate">{site.user.email}</p>
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="text-[#16856B] hover:underline">
              Public site
            </Link>
            <button
              type="button"
              onClick={() => void site.signOutUser()}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-[#102B46]"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 min-w-0">
        {tab === 'overview' && (
          <div className="space-y-8 max-w-5xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <h1 className="font-display text-3xl font-medium text-[#102B46]">
                  Dashboard overview
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Manage {site.settings.orgName} content, settings, and protected submissions.
                </p>
              </div>
              {site.isAdmin && (
                <button
                  type="button"
                  onClick={async () => {
                    setSeedMessage('Syncing demo content to database...');
                    try {
                      await site.seedDemoContent();
                      setSeedMessage('Demo content initialized inside Firestore.');
                    } catch {
                      setSeedMessage('Failed to initialize demo content.');
                    }
                  }}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#16856B] whitespace-nowrap"
                >
                  Sync demo content to database
                </button>
              )}
            </div>

            {seedMessage && <p className="text-sm text-[#16856B]">{seedMessage}</p>}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['Programmes', site.programmes.length],
                ['News articles', site.posts.length],
                ['Events', site.events.length],
                ['Documents', site.documents.length],
              ].map(([label, count]) => (
                <div key={String(label)} className="bg-white border border-slate-200 p-5 space-y-1">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="font-mono-tabular text-3xl font-medium text-[#102B46]">{count}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-medium text-[#102B46]">Deployment readiness checklist</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>1. Update organisation name, address, registration ID, and branding inside Branding settings.</li>
                <li>2. Replace fictional demonstration programmes, team profiles, partners, and TBD impact metrics.</li>
                <li>3. Attach legally reviewed privacy, safeguarding, and financial documents in Documents.</li>
                <li>4. Leave online payment capture disabled until live M-PESA, bank, or PayPal credentials are tested.</li>
                <li>5. Review security rules and audit logs before inviting external editors or viewers.</li>
              </ul>
            </div>
          </div>
        )}

        {(tab === 'programmes' ||
          tab === 'posts' ||
          tab === 'events' ||
          tab === 'team' ||
          tab === 'partners' ||
          tab === 'indicators' ||
          tab === 'documents' ||
          tab === 'media') && <AdminContentManager kind={tab} />}

        {(tab === 'contact_messages' ||
          tab === 'volunteer_applications' ||
          tab === 'sponsorship_enquiries' ||
          tab === 'donation_pledges' ||
          tab === 'complaints_feedback') && <AdminSubmissionsPanel kind={tab} />}

        {tab === 'branding' && <AdminSettingsPanel focusSection="branding" />}
        {tab === 'seo' && <AdminSettingsPanel focusSection="seo" />}
        {tab === 'roles' && <AdminGovernancePanel mode="roles" />}
        {tab === 'audit' && <AdminGovernancePanel mode="audit" />}
      </main>
    </div>
  );
}

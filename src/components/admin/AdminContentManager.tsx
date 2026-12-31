import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { safeId } from '../../lib/firebase';
import { slugify } from '../../lib/validation';
import type {
  DocumentRecord,
  EventItem,
  Indicator,
  MediaAsset,
  Partner,
  Post,
  Programme,
  TeamMember,
} from '../../types/domain';

type ContentKind =
  | 'programmes'
  | 'posts'
  | 'events'
  | 'team'
  | 'partners'
  | 'indicators'
  | 'documents'
  | 'media';

interface FieldSpec {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'number' | 'checkbox';
  options?: string[];
  required?: boolean;
}

const SCHEMAS: Record<ContentKind, { title: string; fields: FieldSpec[] }> = {
  programmes: {
    title: 'Programmes',
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'slug', label: 'URL slug (lowercase-hyphens)', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text', required: true },
      { key: 'location', label: 'Location / Area', type: 'text' },
      { key: 'beneficiariesLabel', label: 'Beneficiary note', type: 'text' },
      { key: 'imageUrl', label: 'Image URL', type: 'text' },
      { key: 'summary', label: 'Short summary', type: 'textarea', required: true },
      { key: 'description', label: 'Full description', type: 'textarea', required: true },
      { key: 'objectives', label: 'Objectives (one per line)', type: 'textarea' },
      { key: 'order', label: 'Display order', type: 'number', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], required: true },
      { key: 'featured', label: 'Feature on homepage', type: 'checkbox' },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  posts: {
    title: 'News & blog posts',
    fields: [
      { key: 'title', label: 'Headline', type: 'text', required: true },
      { key: 'slug', label: 'URL slug', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text', required: true },
      { key: 'author', label: 'Author', type: 'text', required: true },
      { key: 'publishedDate', label: 'Published date (YYYY-MM-DD)', type: 'text', required: true },
      { key: 'imageUrl', label: 'Cover image URL', type: 'text' },
      { key: 'excerpt', label: 'Excerpt', type: 'textarea', required: true },
      { key: 'body', label: 'Article body', type: 'textarea', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], required: true },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  events: {
    title: 'Events',
    fields: [
      { key: 'title', label: 'Event title', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text', required: true },
      { key: 'dateLabel', label: 'Date label', type: 'text', required: true },
      { key: 'location', label: 'Venue / location', type: 'text', required: true },
      { key: 'registrationUrl', label: 'Registration URL (optional)', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'], required: true },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  team: {
    title: 'Team & leadership',
    fields: [
      { key: 'name', label: 'Full name', type: 'text', required: true },
      { key: 'roleTitle', label: 'Role title', type: 'text', required: true },
      { key: 'group', label: 'Group', type: 'select', options: ['leadership', 'board', 'operations'], required: true },
      { key: 'bio', label: 'Short biography', type: 'textarea', required: true },
      { key: 'order', label: 'Display order', type: 'number', required: true },
      { key: 'active', label: 'Visible on public page', type: 'checkbox' },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  partners: {
    title: 'Partner organisations',
    fields: [
      { key: 'name', label: 'Organisation name', type: 'text', required: true },
      { key: 'sector', label: 'Sector', type: 'text', required: true },
      { key: 'websiteUrl', label: 'Website URL (optional)', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'order', label: 'Display order', type: 'number', required: true },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  indicators: {
    title: 'Impact statistics & indicators',
    fields: [
      { key: 'label', label: 'Indicator label', type: 'text', required: true },
      { key: 'value', label: 'Reported value', type: 'text', required: true },
      { key: 'timeframe', label: 'Timeframe / period', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text', required: true },
      { key: 'context', label: 'Verification note / context', type: 'textarea', required: true },
      { key: 'order', label: 'Display order', type: 'number', required: true },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  documents: {
    title: 'Documents & reports',
    fields: [
      { key: 'title', label: 'Document title', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'select', options: ['Annual Report', 'Impact Report', 'Governance', 'Financial Transparency', 'Publication'], required: true },
      { key: 'year', label: 'Year', type: 'text', required: true },
      { key: 'fileFormat', label: 'Format (e.g. PDF)', type: 'text', required: true },
      { key: 'downloadUrl', label: 'Hosted document URL', type: 'text' },
      { key: 'summary', label: 'Summary', type: 'textarea', required: true },
      { key: 'visibility', label: 'Visibility', type: 'select', options: ['public', 'internal'], required: true },
      { key: 'isDemo', label: 'Mark as demonstration data', type: 'checkbox' },
    ],
  },
  media: {
    title: 'Media library',
    fields: [
      { key: 'title', label: 'Asset title', type: 'text', required: true },
      { key: 'url', label: 'Image URL', type: 'text', required: true },
      { key: 'altText', label: 'Accessible alt text', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text', required: true },
    ],
  },
};

function makeEmptyRecord(kind: ContentKind): Record<string, unknown> {
  const id = safeId(kind.slice(0, 6));
  if (kind === 'programmes') {
    return {
      id, title: '', slug: '', category: 'Education', summary: '', description: '',
      objectives: '', location: '', beneficiariesLabel: '', imageUrl: '',
      status: 'draft', featured: false, order: 10, isDemo: false,
    };
  }
  if (kind === 'posts') {
    return {
      id, title: '', slug: '', category: 'Updates', excerpt: '', body: '',
      author: '', imageUrl: '', publishedDate: new Date().toISOString().slice(0, 10),
      status: 'draft', isDemo: false,
    };
  }
  if (kind === 'events') {
    return {
      id, title: '', category: 'Community', dateLabel: '', location: '',
      description: '', registrationUrl: '', status: 'draft', isDemo: false,
    };
  }
  if (kind === 'team') {
    return {
      id, name: '', roleTitle: '', group: 'leadership', bio: '',
      order: 10, active: true, isDemo: false,
    };
  }
  if (kind === 'partners') {
    return { id, name: '', sector: '', description: '', websiteUrl: '', order: 10, isDemo: false };
  }
  if (kind === 'indicators') {
    return { id, label: '', value: 'TBD', timeframe: '2026', context: '', category: 'General', order: 10, isDemo: false };
  }
  if (kind === 'documents') {
    return {
      id, title: '', category: 'Annual Report', year: '2026', fileFormat: 'PDF',
      summary: '', downloadUrl: '', visibility: 'public', isDemo: false,
    };
  }
  return { id, title: '', url: '', altText: '', category: 'General' };
}

export function AdminContentManager({ kind }: { kind: ContentKind }) {
  const site = useSite();
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [feedback, setFeedback] = useState('');

  const rows: Array<Record<string, unknown> & { id: string }> =
    kind === 'programmes'
      ? (site.programmes as unknown as Array<Programme & Record<string, unknown>>)
      : kind === 'posts'
      ? (site.posts as unknown as Array<Post & Record<string, unknown>>)
      : kind === 'events'
      ? (site.events as unknown as Array<EventItem & Record<string, unknown>>)
      : kind === 'team'
      ? (site.team as unknown as Array<TeamMember & Record<string, unknown>>)
      : kind === 'partners'
      ? (site.partners as unknown as Array<Partner & Record<string, unknown>>)
      : kind === 'indicators'
      ? (site.indicators as unknown as Array<Indicator & Record<string, unknown>>)
      : kind === 'documents'
      ? (site.documents as unknown as Array<DocumentRecord & Record<string, unknown>>)
      : (site.media as unknown as Array<MediaAsset & Record<string, unknown>>);

  const schema = SCHEMAS[kind];

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !site.isEditor) return;
    const payload = { ...editing } as Record<string, unknown> & { id: string };
    if ((kind === 'programmes' || kind === 'posts') && !payload.slug && typeof payload.title === 'string') {
      payload.slug = slugify(payload.title);
    }
    try {
      await site.saveEntity(
        kind,
        payload,
        `Saved ${kind} item: ${String(payload.title || payload.name || payload.label || payload.id)}`,
      );
      setEditing(null);
      setFeedback('Saved successfully.');
    } catch {
      setFeedback('Could not save record. Check required fields, URL format, and your permissions.');
    }
  }

  async function handleDelete(id: string, title: string) {
    if (!site.isAdmin) return;
    try {
      await site.deleteEntity(kind, id, `Deleted ${kind} item: ${title}`);
      setFeedback('Record deleted.');
    } catch {
      setFeedback('Delete failed. Only administrators can delete published records.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#102B46]">{schema.title}</h2>
          <p className="text-sm text-slate-600">
            {rows.length} record{rows.length === 1 ? '' : 's'} currently displayed.
          </p>
        </div>
        {site.isEditor && (
          <button
            type="button"
            onClick={() => {
              setFeedback('');
              setEditing(makeEmptyRecord(kind));
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            <Plus className="w-4 h-4" />
            Add new
          </button>
        )}
      </div>

      {feedback && <p role="status" className="text-sm text-[#16856B]">{feedback}</p>}

      {editing && (
        <form onSubmit={handleSave} className="bg-white border border-slate-300 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="font-display text-lg font-medium text-[#102B46]">Edit record</h3>
            <button type="button" onClick={() => setEditing(null)} className="text-xs text-slate-600 hover:underline">
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schema.fields.map((field) => (
              <label
                key={field.key}
                className={`block space-y-1 ${field.type === 'textarea' ? 'md:col-span-2' : ''}`}
              >
                {field.type === 'checkbox' ? (
                  <span className="flex items-center gap-2 pt-4 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(editing[field.key])}
                      onChange={(e) => setEditing((p) => ({ ...p!, [field.key]: e.target.checked }))}
                      className="w-4 h-4 accent-[#16856B]"
                    />
                    {field.label}
                  </span>
                ) : (
                  <>
                    <span className="text-xs font-medium text-slate-700">{field.label}</span>
                    {field.type === 'textarea' ? (
                      <textarea
                        required={field.required}
                        rows={3}
                        value={String(editing[field.key] ?? '')}
                        onChange={(e) => setEditing((p) => ({ ...p!, [field.key]: e.target.value }))}
                        className="w-full border border-slate-300 px-3 py-2 text-sm"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={String(editing[field.key] ?? field.options?.[0] ?? '')}
                        onChange={(e) => setEditing((p) => ({ ...p!, [field.key]: e.target.value }))}
                        className="w-full border border-slate-300 px-3 py-2 text-sm bg-white"
                      >
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : field.type === 'number' ? (
                      <input
                        required={field.required}
                        type="number"
                        min={0}
                        max={999}
                        value={Number(editing[field.key] ?? 0)}
                        onChange={(e) => setEditing((p) => ({ ...p!, [field.key]: Number(e.target.value) }))}
                        className="w-full border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                      />
                    ) : (
                      <input
                        required={field.required}
                        type="text"
                        value={String(editing[field.key] ?? '')}
                        onChange={(e) => setEditing((p) => ({ ...p!, [field.key]: e.target.value }))}
                        className="w-full border border-slate-300 px-3 py-2 text-sm"
                      />
                    )}
                  </>
                )}
              </label>
            ))}
          </div>
          <div className="pt-2 flex gap-3">
            <button type="submit" className="px-5 py-2 text-sm font-medium text-white bg-[#16856B]">
              Save record
            </button>
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-sm border border-slate-300 text-slate-700">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
              <th className="py-3 px-4">Title / Name</th>
              <th className="py-3 px-4">Meta</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {rows.map((row) => {
              const label = String(row.title || row.name || row.label || row.id);
              const meta = String(row.category || row.roleTitle || row.sector || row.timeframe || '');
              const statusText = String(row.status || row.visibility || (row.active === false ? 'hidden' : 'active'));
              return (
                <tr key={row.id} className="hover:bg-[#F5F7FA]/70">
                  <td className="py-3 px-4 font-medium text-[#102B46]">{label}</td>
                  <td className="py-3 px-4 text-slate-600">{meta}</td>
                  <td className="py-3 px-4 text-xs text-slate-600">{statusText}</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                    {site.isEditor && (
                      <button
                        type="button"
                        onClick={() => setEditing({ ...row })}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#102B46] hover:text-[#16856B]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                    )}
                    {site.isAdmin && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(row.id, label)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline ml-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

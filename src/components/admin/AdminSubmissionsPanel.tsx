import { useEffect, useState } from 'react';
import { collection, doc, getDocs, limit, orderBy, query, updateDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';

type SubmissionKind =
  | 'contact_messages'
  | 'volunteer_applications'
  | 'sponsorship_enquiries'
  | 'donation_pledges'
  | 'complaints_feedback';

const META: Record<SubmissionKind, { label: string; statuses: string[]; adminOnly?: boolean }> = {
  contact_messages: { label: 'Contact messages', statuses: ['new', 'reviewed', 'archived'] },
  volunteer_applications: { label: 'Volunteer applications', statuses: ['new', 'reviewed', 'shortlisted', 'archived'] },
  sponsorship_enquiries: { label: 'Sponsorship enquiries', statuses: ['new', 'in_discussion', 'closed'] },
  donation_pledges: { label: 'Donation records & pledges', statuses: ['awaiting_integration', 'pledged_unverified', 'verified_manual', 'archived'] },
  complaints_feedback: { label: 'Confidential complaints & safeguarding', statuses: ['new', 'under_review', 'resolved'], adminOnly: true },
};

export function AdminSubmissionsPanel({ kind }: { kind: SubmissionKind }) {
  const { isAdmin, isEditor, writeAuditLog } = useSite();
  const [rows, setRows] = useState<Array<Record<string, unknown> & { id: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const meta = META[kind];
  const blocked = Boolean(meta.adminOnly && !isAdmin);

  useEffect(() => {
    if (blocked) {
      setLoading(false);
      return;
    }
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const q = query(collection(db, kind), orderBy('createdAt', 'desc'), limit(50));
        const snap = await getDocs(q);
        if (!active) return;
        setRows(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Record<string, unknown>) })));
      } catch (err) {
        if (!active) return;
        setError('Unable to load submissions right now. Confirm your role permissions.');
        handleFirestoreError(err, OperationType.LIST, kind);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [kind, blocked]);

  async function changeStatus(id: string, nextStatus: string) {
    if (kind === 'donation_pledges' && !isAdmin) return;
    if (kind === 'complaints_feedback' && !isAdmin) return;
    if (!isEditor) return;
    try {
      await updateDoc(doc(db, kind, id), { status: nextStatus });
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
      await writeAuditLog('status_update', kind, id, `Changed ${kind} status to ${nextStatus}`);
    } catch (err) {
      setError('Failed to update status.');
      handleFirestoreError(err, OperationType.UPDATE, `${kind}/${id}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <h2 className="font-display text-2xl font-medium text-[#102B46]">{meta.label}</h2>
        <p className="text-sm text-slate-600">
          Protected records accessible only to authorised staff roles.
        </p>
      </div>

      {blocked ? (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 px-4 py-3">
          Restricted: Confidential complaints and safeguarding reports can only be read by administrators.
        </p>
      ) : loading ? (
        <p className="text-sm text-slate-500">Loading submissions...</p>
      ) : error ? (
        <p className="text-sm text-red-700">{error}</p>
      ) : rows.length === 0 ? (
        <div className="bg-white border border-slate-200 p-8 text-sm text-slate-600">
          No submissions recorded in this queue yet.
        </div>
      ) : (
        <div className="bg-white border border-slate-200 divide-y divide-slate-200">
          {rows.map((row) => {
            const canEditStatus =
              kind === 'donation_pledges' || kind === 'complaints_feedback' ? isAdmin : isEditor;
            const heading = String(
              row.fullName || row.donorName || row.organisationName || row.reporterName || 'Anonymous submission',
            );
            const sub = String(row.email || row.reporterContact || row.category || '');
            const body = String(row.message || row.experience || row.details || row.description || row.notes || '');
            return (
              <div key={row.id} className="p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-sm font-semibold text-[#102B46]">
                    {heading}
                    {sub && <span className="font-normal text-slate-500"> · {sub}</span>}
                  </p>
                  {kind === 'donation_pledges' && (
                    <p className="text-xs font-mono-tabular text-[#16856B]">
                      {String(row.method)} · {String(row.currency)} {String(row.amount)} · {String(row.programmeDesignation || '')}
                    </p>
                  )}
                  {body && <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{body}</p>}
                  <p className="text-xs font-mono-tabular text-slate-400">Ref: {row.id}</p>
                </div>

                <div className="shrink-0">
                  <select
                    aria-label="Update status"
                    disabled={!canEditStatus}
                    value={String(row.status || meta.statuses[0])}
                    onChange={(e) => void changeStatus(row.id, e.target.value)}
                    className="border border-slate-300 px-3 py-1.5 text-xs bg-white disabled:bg-slate-100"
                  >
                    {meta.statuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

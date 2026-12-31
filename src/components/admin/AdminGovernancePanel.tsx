import React, { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, getDocs, limit, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { useSite } from '../../context/SiteContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import type { AuditLog, RoleAssignment } from '../../types/domain';

export function AdminGovernancePanel({ mode }: { mode: 'roles' | 'audit' }) {
  const { isAdmin, user, writeAuditLog } = useSite();
  const [roles, setRoles] = useState<RoleAssignment[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [form, setForm] = useState({ uid: '', email: '', displayName: '', role: 'editor' as 'admin' | 'editor' | 'viewer' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!isAdmin) return;
    if (mode === 'roles') {
      void getDocs(query(collection(db, 'roles'), limit(50)))
        .then((snap) => setRoles(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RoleAssignment, 'id'>) }))))
        .catch((err) => handleFirestoreError(err, OperationType.LIST, 'roles'));
    } else {
      void getDocs(query(collection(db, 'audit_logs'), orderBy('timestamp', 'desc'), limit(50)))
        .then((snap) => setLogs(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLog, 'id'>) }))))
        .catch((err) => handleFirestoreError(err, OperationType.LIST, 'audit_logs'));
    }
  }, [isAdmin, mode]);

  async function saveRole(e: React.FormEvent) {
    e.preventDefault();
    if (!isAdmin) return;
    const cleanUid = form.uid.trim();
    if (!/^[a-zA-Z0-9_-]{4,128}$/.test(cleanUid)) {
      setStatus('Please provide a valid Firebase Auth UID.');
      return;
    }
    try {
      await setDoc(doc(db, 'roles', cleanUid), {
        uid: cleanUid,
        email: form.email.trim(),
        displayName: form.displayName.trim(),
        role: form.role,
        active: true,
        updatedAt: serverTimestamp(),
      });
      setRoles((prev) => [
        ...prev.filter((r) => r.uid !== cleanUid),
        { id: cleanUid, uid: cleanUid, email: form.email.trim(), displayName: form.displayName.trim(), role: form.role, active: true },
      ]);
      await writeAuditLog('role_assign', 'roles', cleanUid, `Assigned ${form.role} to ${form.email}`);
      setForm({ uid: '', email: '', displayName: '', role: 'editor' });
      setStatus('Role saved and enforced by Firestore security rules.');
    } catch (err) {
      setStatus('Could not save role.');
      handleFirestoreError(err, OperationType.WRITE, `roles/${cleanUid}`);
    }
  }

  async function removeRole(uid: string) {
    if (!isAdmin || uid === user?.uid) return;
    try {
      await deleteDoc(doc(db, 'roles', uid));
      setRoles((prev) => prev.filter((r) => r.uid !== uid));
      await writeAuditLog('role_remove', 'roles', uid, `Revoked role access for ${uid}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `roles/${uid}`);
    }
  }

  if (!isAdmin) {
    return (
      <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 px-4 py-3">
        Restricted: Only administrators can view user roles and immutable audit logs.
      </p>
    );
  }

  if (mode === 'audit') {
    return (
      <div className="space-y-6">
        <div className="pb-4 border-b border-slate-200">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">Audit logs</h2>
          <p className="text-sm text-slate-600">Append-only administrative activity history enforced by database rules.</p>
        </div>
        <div className="bg-white border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Resource</th>
                <th className="py-3 px-4">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 px-4 text-slate-500">No audit entries logged yet.</td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 px-4 text-slate-700">{log.actorEmail}</td>
                    <td className="py-3 px-4 font-mono-tabular text-xs text-[#16856B]">{log.action}</td>
                    <td className="py-3 px-4 font-mono-tabular text-xs text-slate-600">{log.resourceType}</td>
                    <td className="py-3 px-4 text-slate-600">{log.summary}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-slate-200">
        <h2 className="font-display text-2xl font-medium text-[#102B46]">User & role management</h2>
        <p className="text-sm text-slate-600">
          Server-enforced permissions: Admin (full access), Editor (content & forms), Viewer (read-only).
        </p>
      </div>

      <form onSubmit={saveRole} className="bg-white border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[#102B46]">Assign staff role</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required type="text" placeholder="Firebase Auth UID" value={form.uid} onChange={(e) => setForm((p) => ({ ...p, uid: e.target.value }))} className="border border-slate-300 px-3 py-2 text-sm font-mono-tabular" />
          <input required type="email" placeholder="Staff email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="border border-slate-300 px-3 py-2 text-sm" />
          <input type="text" placeholder="Display name" value={form.displayName} onChange={(e) => setForm((p) => ({ ...p, displayName: e.target.value }))} className="border border-slate-300 px-3 py-2 text-sm" />
          <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value as typeof form.role }))} className="border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="viewer">Viewer (read-only)</option>
            <option value="editor">Editor (content & queues)</option>
            <option value="admin">Admin (full control)</option>
          </select>
        </div>
        {status && <p className="text-xs text-[#16856B]">{status}</p>}
        <button type="submit" className="px-5 py-2 text-sm font-medium text-white bg-[#102B46]">
          Save role assignment
        </button>
      </form>

      <div className="bg-white border border-slate-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">UID</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {roles.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 px-4 text-slate-500">
                  No additional staff roles assigned yet. Your bootstrap administrator account is active.
                </td>
              </tr>
            ) : (
              roles.map((r) => (
                <tr key={r.uid}>
                  <td className="py-3 px-4 font-medium text-[#102B46]">{r.email}</td>
                  <td className="py-3 px-4 font-mono-tabular text-xs text-slate-500">{r.uid}</td>
                  <td className="py-3 px-4 text-xs text-[#16856B] font-medium">{r.role}</td>
                  <td className="py-3 px-4 text-right">
                    {r.uid !== user?.uid && (
                      <button type="button" onClick={() => void removeRole(r.uid)} className="text-xs text-red-700 hover:underline">
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

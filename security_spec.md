# ImpactCore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Unmatched Firestore paths deny all reads and writes.
2. **RBAC Authority**: Roles (`admin`, `editor`, `viewer`) come strictly from `/roles/{uid}` or the verified bootstrap admin email (`email_verified == true`). Self-assignment is impossible.
3. **Draft & Private Content Isolation**: Public `get` and `list` queries on `programmes`, `posts`, `events`, and `documents` strictly enforce `status == 'published'` or `visibility == 'public'`.
4. **PII Isolation**: Public forms (`contact_messages`, `volunteer_applications`, `sponsorship_enquiries`, `donation_pledges`, `complaints_feedback`) permit anonymous `create` only with strict schema validation, server timestamp (`request.time`), initial workflow status, and empty `honeypot`. `read`/`list` is restricted to authorized staff (`admin`/`editor`/`viewer`), with `complaints_feedback` restricted to `admin` only.
5. **No Payment Spoofing**: Donation pledges cannot be created with verified/paid statuses from the public client; they must initialize to `awaiting_integration` or `pledged_unverified`.
6. **Immutable Audit Trail**: `audit_logs` permits `create` only by verified staff with `actorUid == request.auth.uid` and `timestamp == request.time`. `update` and `delete` are forbidden for everyone.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Self-assigned admin role**: Unprivileged user writes `/roles/{ownUid}` with `{ role: "admin", active: true }`.
2. **Spoofed unverified admin email**: Token with `email: "hogajacquesolivier@gmail.com"`, `email_verified: false` reading `/complaints_feedback`.
3. **Shadow field on contact submission**: Creating `/contact_messages/msg1` with extra key `{ isAdmin: true }`.
4. **Bot honeypot triggered**: Creating `/contact_messages/msg2` with `{ honeypot: "spam-bot-value" }`.
5. **Donation status forgery**: Public create on `/donation_pledges/d1` with `{ status: "verified_manual" }`.
6. **Oversized string poisoning**: Creating `/programmes/prog1` with `description` length > 4000 or document ID > 128 chars.
7. **Draft content leak**: Anonymous `list` query on `/posts` without `status == 'published'`.
8. **Cross-role PII leak**: `editor` or `viewer` attempting `get`/`list` on `/complaints_feedback`.
9. **Audit log tampering**: Admin or editor attempting `update` or `delete` on `/audit_logs/log1`.
10. **Forged audit actor**: Editor creating `/audit_logs/log2` with `actorUid: "another-user-uid"`.
11. **Client-supplied timestamp**: Creating `/contact_messages/msg3` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
12. **Privilege escalation on site settings**: `editor` or `viewer` attempting `update` on `/settings/site`.

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_SITE_SETTINGS,
  DEMO_DOCUMENTS,
  DEMO_EVENTS,
  DEMO_INDICATORS,
  DEMO_MEDIA,
  DEMO_PARTNERS,
  DEMO_POSTS,
  DEMO_PROGRAMMES,
  DEMO_TEAM,
  DEMO_TESTIMONIALS,
} from '../data/demoData';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  safeId,
  testFirestoreConnection,
} from '../lib/firebase';
import type {
  DocumentRecord,
  EventItem,
  Indicator,
  MediaAsset,
  Partner,
  Post,
  Programme,
  SiteSettings,
  TeamMember,
  Testimonial,
  UserRole,
} from '../types/domain';

interface SiteContextValue {
  settings: SiteSettings;
  programmes: Programme[];
  posts: Post[];
  events: EventItem[];
  team: TeamMember[];
  partners: Partner[];
  indicators: Indicator[];
  documents: DocumentRecord[];
  testimonials: Testimonial[];
  media: MediaAsset[];
  loadingPublic: boolean;
  isLiveSynced: boolean;
  user: User | null;
  authReady: boolean;
  role: UserRole;
  isAdmin: boolean;
  isEditor: boolean;
  isStaff: boolean;
  signInGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshPublicContent: () => Promise<void>;
  seedDemoContent: () => Promise<void>;
  writeAuditLog: (action: string, resourceType: string, resourceId: string, summary: string) => Promise<void>;
  updateSiteSettings: (next: SiteSettings) => Promise<void>;
  saveEntity: <T extends { id: string }>(collectionName: string, item: T, summary: string) => Promise<void>;
  deleteEntity: (collectionName: string, id: string, summary: string) => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function applyThemeToDocument(settings: SiteSettings) {
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', settings.primaryColor || '#102B46');
  root.style.setProperty('--brand-secondary', settings.secondaryColor || '#16856B');
  root.style.setProperty('--brand-accent', settings.accentColor || '#F4B942');

  if (settings.typographyPreset === 'modern') {
    root.style.setProperty('--font-display', "'Plus Jakarta Sans', system-ui, sans-serif");
    root.style.setProperty('--font-body', "'Plus Jakarta Sans', system-ui, sans-serif");
  } else if (settings.typographyPreset === 'classic') {
    root.style.setProperty('--font-display', "'Fraunces', Georgia, serif");
    root.style.setProperty('--font-body', "Georgia, 'Times New Roman', serif");
  } else {
    root.style.setProperty('--font-display', "'Fraunces', Georgia, serif");
    root.style.setProperty('--font-body', "'Plus Jakarta Sans', system-ui, sans-serif");
  }

  if (settings.seoTitle) {
    document.title = settings.seoTitle;
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && settings.seoDescription) {
    metaDesc.setAttribute('content', settings.seoDescription);
  }
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [programmes, setProgrammes] = useState<Programme[]>(DEMO_PROGRAMMES);
  const [posts, setPosts] = useState<Post[]>(DEMO_POSTS);
  const [events, setEvents] = useState<EventItem[]>(DEMO_EVENTS);
  const [team, setTeam] = useState<TeamMember[]>(DEMO_TEAM);
  const [partners, setPartners] = useState<Partner[]>(DEMO_PARTNERS);
  const [indicators, setIndicators] = useState<Indicator[]>(DEMO_INDICATORS);
  const [documents, setDocuments] = useState<DocumentRecord[]>(DEMO_DOCUMENTS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEMO_TESTIMONIALS);
  const [media, setMedia] = useState<MediaAsset[]>(DEMO_MEDIA);
  const [loadingPublic, setLoadingPublic] = useState<boolean>(true);
  const [isLiveSynced, setIsLiveSynced] = useState<boolean>(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [role, setRole] = useState<UserRole>('guest');

  useEffect(() => {
    applyThemeToDocument(settings);
  }, [settings]);

  const refreshPublicContent = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const settingsSnap = await getDoc(doc(db, 'settings', 'site')).catch(() => null);
      let anyLive = false;
      if (settingsSnap && settingsSnap.exists()) {
        const data = settingsSnap.data() as Partial<SiteSettings>;
        setSettings({ ...DEFAULT_SITE_SETTINGS, ...data });
        anyLive = true;
      }

      const [
        progSnap,
        postSnap,
        eventSnap,
        teamSnap,
        partnerSnap,
        indSnap,
        docSnap,
        testSnap,
        mediaSnap,
      ] = await Promise.all([
        getDocs(query(collection(db, 'programmes'), where('status', '==', 'published'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'posts'), where('status', '==', 'published'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'events'), where('status', '==', 'published'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'team'), where('active', '==', true), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'partners'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'indicators'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'documents'), where('visibility', '==', 'public'), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'testimonials'), where('approved', '==', true), limit(50))).catch(() => null),
        getDocs(query(collection(db, 'media'), limit(50))).catch(() => null),
      ]);

      if (progSnap && !progSnap.empty) {
        setProgrammes(
          progSnap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Programme, 'id'>) }))
            .sort((a, b) => a.order - b.order),
        );
        anyLive = true;
      }
      if (postSnap && !postSnap.empty) {
        setPosts(
          postSnap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Post, 'id'>) }))
            .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)),
        );
        anyLive = true;
      }
      if (eventSnap && !eventSnap.empty) {
        setEvents(eventSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EventItem, 'id'>) })));
        anyLive = true;
      }
      if (teamSnap && !teamSnap.empty) {
        setTeam(
          teamSnap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<TeamMember, 'id'>) }))
            .sort((a, b) => a.order - b.order),
        );
        anyLive = true;
      }
      if (partnerSnap && !partnerSnap.empty) {
        setPartners(
          partnerSnap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Partner, 'id'>) }))
            .sort((a, b) => a.order - b.order),
        );
        anyLive = true;
      }
      if (indSnap && !indSnap.empty) {
        setIndicators(
          indSnap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Indicator, 'id'>) }))
            .sort((a, b) => a.order - b.order),
        );
        anyLive = true;
      }
      if (docSnap && !docSnap.empty) {
        setDocuments(docSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DocumentRecord, 'id'>) })));
        anyLive = true;
      }
      if (testSnap && !testSnap.empty) {
        setTestimonials(testSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Testimonial, 'id'>) })));
        anyLive = true;
      }
      if (mediaSnap && !mediaSnap.empty) {
        setMedia(mediaSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MediaAsset, 'id'>) })));
        anyLive = true;
      }
      setIsLiveSynced(anyLive);
    } finally {
      setLoadingPublic(false);
    }
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    void refreshPublicContent();
  }, [refreshPublicContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setRole('guest');
        setAuthReady(true);
        return;
      }

      if (
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
      ) {
        setRole('admin');
        setAuthReady(true);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'roles', currentUser.uid));
        if (snap.exists()) {
          const data = snap.data() as { role?: UserRole; active?: boolean };
          if (data.active && (data.role === 'admin' || data.role === 'editor' || data.role === 'viewer')) {
            setRole(data.role);
          } else {
            setRole('guest');
          }
        } else {
          setRole('guest');
        }
      } catch {
        setRole('guest');
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const signInGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const writeAuditLog = useCallback(
    async (action: string, resourceType: string, resourceId: string, summary: string) => {
      const current = auth.currentUser;
      if (!current || !current.email) return;
      const logId = safeId('audit');
      const path = `audit_logs/${logId}`;
      try {
        await setDoc(doc(db, 'audit_logs', logId), {
          actorUid: current.uid,
          actorEmail: current.email,
          action: action.slice(0, 80),
          resourceType: resourceType.slice(0, 80),
          resourceId: resourceId.slice(0, 128),
          summary: summary.slice(0, 300),
          timestamp: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [],
  );

  const updateSiteSettings = useCallback(
    async (next: SiteSettings) => {
      const path = 'settings/site';
      try {
        await setDoc(doc(db, 'settings', 'site'), {
          ...next,
          updatedAt: serverTimestamp(),
        });
        setSettings(next);
        setIsLiveSynced(true);
        await writeAuditLog('update', 'settings', 'site', `Updated organisation settings for ${next.orgName}`);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [writeAuditLog],
  );

  const saveEntity = useCallback(
    async <T extends { id: string }>(collectionName: string, item: T, summary: string) => {
      const { id, ...rest } = item;
      const path = `${collectionName}/${id}`;
      try {
        await setDoc(doc(db, collectionName, id), {
          ...rest,
          updatedAt: serverTimestamp(),
        });
        await writeAuditLog('save', collectionName, id, summary);
        await refreshPublicContent();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [refreshPublicContent, writeAuditLog],
  );

  const deleteEntity = useCallback(
    async (collectionName: string, id: string, summary: string) => {
      const path = `${collectionName}/${id}`;
      try {
        await deleteDoc(doc(db, collectionName, id));
        await writeAuditLog('delete', collectionName, id, summary);
        await refreshPublicContent();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [refreshPublicContent, writeAuditLog],
  );

  const seedDemoContent = useCallback(async () => {
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'settings', 'site'), {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: serverTimestamp(),
      });
      for (const item of DEMO_PROGRAMMES) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'programmes', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_POSTS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'posts', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_EVENTS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'events', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_TEAM) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'team', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_PARTNERS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'partners', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_INDICATORS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'indicators', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_DOCUMENTS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'documents', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_TESTIMONIALS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'testimonials', id), { ...rest, updatedAt: serverTimestamp() });
      }
      for (const item of DEMO_MEDIA) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'media', id), { ...rest, updatedAt: serverTimestamp() });
      }
      await batch.commit();
      await writeAuditLog('seed', 'database', 'demo-bundle', 'Initialized fictional Horizon Community Initiative demo content');
      await refreshPublicContent();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'batch-seed');
    }
  }, [refreshPublicContent, writeAuditLog]);

  const value = useMemo<SiteContextValue>(
    () => ({
      settings,
      programmes,
      posts,
      events,
      team,
      partners,
      indicators,
      documents,
      testimonials,
      media,
      loadingPublic,
      isLiveSynced,
      user,
      authReady,
      role,
      isAdmin: role === 'admin',
      isEditor: role === 'admin' || role === 'editor',
      isStaff: role === 'admin' || role === 'editor' || role === 'viewer',
      signInGoogle,
      signOutUser,
      refreshPublicContent,
      seedDemoContent,
      writeAuditLog,
      updateSiteSettings,
      saveEntity,
      deleteEntity,
    }),
    [
      settings,
      programmes,
      posts,
      events,
      team,
      partners,
      indicators,
      documents,
      testimonials,
      media,
      loadingPublic,
      isLiveSynced,
      user,
      authReady,
      role,
      signInGoogle,
      signOutUser,
      refreshPublicContent,
      seedDemoContent,
      writeAuditLog,
      updateSiteSettings,
      saveEntity,
      deleteEntity,
    ],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}

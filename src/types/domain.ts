export type TypographyPreset = 'editorial' | 'modern' | 'classic';
export type UserRole = 'admin' | 'editor' | 'viewer' | 'guest';
export type PublishStatus = 'published' | 'draft';

export interface SiteSettings {
  orgName: string;
  orgAbbreviation: string;
  tagline: string;
  demoNotice: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  typographyPreset: TypographyPreset;
  contactEmail: string;
  contactPhone: string;
  physicalAddress: string;
  officeHours: string;
  registrationLabel: string;
  calendlyUrl: string;
  socialFacebook: string;
  socialLinkedIn: string;
  socialX: string;
  socialInstagram: string;
  socialYouTube: string;
  footerSummary: string;
  seoTitle: string;
  seoDescription: string;
  mpesaPaybill: string;
  bankDetails: string;
  paypalEmail: string;
  paymentsEnabled: boolean;
}

export interface Programme {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  objectives: string;
  location: string;
  beneficiariesLabel: string;
  imageUrl: string;
  status: PublishStatus;
  featured: boolean;
  order: number;
  isDemo: boolean;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string;
  author: string;
  imageUrl: string;
  publishedDate: string;
  status: PublishStatus;
  isDemo: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  location: string;
  description: string;
  registrationUrl: string;
  status: PublishStatus;
  isDemo: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  roleTitle: string;
  group: 'leadership' | 'board' | 'operations';
  bio: string;
  order: number;
  active: boolean;
  isDemo: boolean;
}

export interface Partner {
  id: string;
  name: string;
  sector: string;
  description: string;
  websiteUrl: string;
  order: number;
  isDemo: boolean;
}

export interface Indicator {
  id: string;
  label: string;
  value: string;
  timeframe: string;
  context: string;
  category: string;
  order: number;
  isDemo: boolean;
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: string;
  year: string;
  fileFormat: string;
  summary: string;
  downloadUrl: string;
  visibility: 'public' | 'internal';
  isDemo: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  roleLabel: string;
  organisation: string;
  approved: boolean;
  isDemo: boolean;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  altText: string;
  category: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAt?: unknown;
}

export interface VolunteerApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  programmeArea: string;
  availability: string;
  experience: string;
  status: 'new' | 'reviewed' | 'shortlisted' | 'archived';
  createdAt?: unknown;
}

export interface SponsorshipEnquiry {
  id: string;
  organisationName: string;
  contactName: string;
  email: string;
  enquiryType: 'sponsorship' | 'partnership' | 'in_kind';
  programmeInterest: string;
  details: string;
  status: 'new' | 'in_discussion' | 'closed';
  createdAt?: unknown;
}

export interface DonationPledge {
  id: string;
  donorName: string;
  email: string;
  method: 'mpesa' | 'bank_transfer' | 'paypal' | 'sponsorship' | 'in_kind';
  currency: string;
  amount: number;
  programmeDesignation: string;
  notes: string;
  status: 'awaiting_integration' | 'pledged_unverified' | 'verified_manual' | 'archived';
  createdAt?: unknown;
}

export interface ComplaintFeedback {
  id: string;
  category: 'feedback' | 'complaint' | 'safeguarding' | 'whistleblowing';
  anonymous: boolean;
  reporterName: string;
  reporterContact: string;
  description: string;
  status: 'new' | 'under_review' | 'resolved';
  createdAt?: unknown;
}

export interface RoleAssignment {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor' | 'viewer';
  active: boolean;
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  summary: string;
  timestamp?: unknown;
}

import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .max(500)
  .refine(
    (val) => val === '' || val.startsWith('/') || /^https?:\/\/.+/.test(val),
    'URL must start with https://, http://, or /',
  );

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().min(2, 'Please enter a subject.').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(2500),
  honeypot: z.string().max(0),
});

export const volunteerFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z.string().trim().max(40).optional().default(''),
  programmeArea: z.string().trim().min(2, 'Please select a programme area.').max(100),
  availability: z.string().trim().min(2, 'Please share your availability.').max(80),
  experience: z
    .string()
    .trim()
    .min(10, 'Please briefly describe your relevant experience or interest.')
    .max(2000),
  honeypot: z.string().max(0),
});

export const sponsorshipFormSchema = z.object({
  organisationName: z.string().trim().min(2, 'Please enter your organisation name.').max(160),
  contactName: z.string().trim().min(2, 'Please enter a contact person.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  enquiryType: z.enum(['sponsorship', 'partnership', 'in_kind']),
  programmeInterest: z.string().trim().max(140).optional().default(''),
  details: z
    .string()
    .trim()
    .min(10, 'Please provide a brief overview of your enquiry.')
    .max(2500),
  honeypot: z.string().max(0),
});

export const donationPledgeSchema = z.object({
  donorName: z.string().trim().min(2, 'Please enter your name or organisation.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  method: z.enum(['mpesa', 'bank_transfer', 'paypal', 'sponsorship', 'in_kind']),
  currency: z.string().trim().min(3).max(10),
  amount: z.number().finite().min(0).max(100000000),
  programmeDesignation: z.string().trim().max(140).optional().default('General Community Fund'),
  notes: z.string().trim().max(800).optional().default(''),
  honeypot: z.string().max(0),
});

export const complaintFormSchema = z.object({
  category: z.enum(['feedback', 'complaint', 'safeguarding', 'whistleblowing']),
  anonymous: z.boolean(),
  reporterName: z.string().trim().max(120).optional().default(''),
  reporterContact: z.string().trim().max(160).optional().default(''),
  description: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters so we can review carefully.')
    .max(3000),
  honeypot: z.string().max(0),
});

export const siteSettingsSchema = z.object({
  orgName: z.string().trim().min(2).max(140),
  orgAbbreviation: z.string().trim().min(1).max(20),
  tagline: z.string().trim().max(200),
  demoNotice: z.string().trim().max(300),
  logoUrl: safeUrlSchema,
  faviconUrl: safeUrlSchema,
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  secondaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  typographyPreset: z.enum(['editorial', 'modern', 'classic']),
  contactEmail: z.string().trim().max(160),
  contactPhone: z.string().trim().max(60),
  physicalAddress: z.string().trim().max(240),
  officeHours: z.string().trim().max(120),
  registrationLabel: z.string().trim().max(200),
  calendlyUrl: safeUrlSchema.refine((v) => v.length <= 300),
  socialFacebook: safeUrlSchema.refine((v) => v.length <= 300),
  socialLinkedIn: safeUrlSchema.refine((v) => v.length <= 300),
  socialX: safeUrlSchema.refine((v) => v.length <= 300),
  socialInstagram: safeUrlSchema.refine((v) => v.length <= 300),
  socialYouTube: safeUrlSchema.refine((v) => v.length <= 300),
  footerSummary: z.string().trim().max(400),
  seoTitle: z.string().trim().max(120),
  seoDescription: z.string().trim().max(240),
  mpesaPaybill: z.string().trim().max(120),
  bankDetails: z.string().trim().max(400),
  paypalEmail: z.string().trim().max(160),
  paymentsEnabled: z.boolean(),
});

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

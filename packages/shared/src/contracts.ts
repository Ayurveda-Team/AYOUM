import { z } from 'zod';

export const IntakeRoleSchema = z.enum(['waitlist', 'vaidya', 'clinic']);
export type IntakeRole = z.infer<typeof IntakeRoleSchema>;

export const DoshaSchema = z.enum(['Vata', 'Pitta', 'Kapha', 'Tridoshic', 'Unknown']);
export type Dosha = z.infer<typeof DoshaSchema>;

export const WaitlistSignupSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name').max(120),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6).max(24).optional().or(z.literal('')),
  city: z.string().max(100).optional().or(z.literal('')),
  primaryGoal: z.string().max(120).optional().or(z.literal('')),
  preferredLanguage: z.string().default('English'),
  whatsappOptIn: z.boolean().default(true),
  joinType: z.enum(['general', 'practitioner', 'volunteer']).default('general'),
  applicationDetails: z.record(z.string(), z.unknown()).optional(),
});
export type WaitlistSignupInput = z.infer<typeof WaitlistSignupSchema>;

export const VaidyaApplicationSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name').max(120),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Please enter a valid phone number').max(24),
  qualification: z.string().min(2, 'e.g. BAMS, MD (Ayurveda)').max(120),
  registrationNumber: z.string().min(3, 'Council registration number required').max(80),
  yearsExperience: z.number().int().min(0).max(70),
  specializations: z.array(z.string()).min(1, 'Select at least one specialization'),
  city: z.string().min(2).max(100),
  languages: z.array(z.string()).default(['English', 'Hindi']),
});
export type VaidyaApplicationInput = z.infer<typeof VaidyaApplicationSchema>;

export const ClinicPartnerSchema = z.object({
  clinicName: z.string().min(2, 'Clinic name is required').max(140),
  contactName: z.string().min(2, 'Contact person name is required').max(120),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Please enter a valid phone number').max(24),
  city: z.string().min(2).max(100),
  practitionerCount: z.number().int().min(1).max(500),
  monthlyPatients: z.string().max(60).optional().or(z.literal('')),
  interestedModules: z.array(z.string()).default(['ClinicOS CRM', 'WhatsApp Automation']),
});
export type ClinicPartnerInput = z.infer<typeof ClinicPartnerSchema>;

export const AyurCoachQuerySchema = z.object({
  prompt: z.string().min(2).max(500),
  dosha: DoshaSchema.default('Unknown'),
  season: z.string().max(40).optional(),
});
export type AyurCoachQueryInput = z.infer<typeof AyurCoachQuerySchema>;

export interface SubmissionRecord<T> {
  id: string;
  createdAt: string;
  status: 'received' | 'queued_for_review' | 'verified';
  payload: T;
}

export interface EcosystemSnapshot {
  waitlistCount: number;
  verifiedVaidyasCount: number;
  partnerClinicsCount: number;
  plantPointsIssued: number;
  activeProgramsCount: number;
  languagesSupported: number;
  updatedAt: string;
}

export interface AyurCoachPreviewResponse {
  doshaFocus: Dosha;
  summary: string;
  dinacharyaTips: string[];
  ritucharyaNote: string;
  plantPointsPotential: number;
}

export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
  source: 'api' | 'preview-fallback';
}

export interface ApiErrorResponse {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

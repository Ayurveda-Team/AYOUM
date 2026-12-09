import type {
  ApiResponse,
  AyurCoachPreviewResponse,
  AyurCoachQueryInput,
  ClinicPartnerInput,
  EcosystemSnapshot,
  SubmissionRecord,
  VaidyaApplicationInput,
  WaitlistSignupInput,
} from '@ayoum/shared';

const API_BASE = import.meta.env.VITE_API_URL ?? '';
const MAX_WAITLIST_UPLOAD_BYTES = 4 * 1024 * 1024;
const WAITLIST_UPLOAD_TOO_LARGE_MESSAGE =
  'Selected files are too large. Please reduce their combined size to under 4 MB and try again.';

const FALLBACK_SNAPSHOT: EcosystemSnapshot = {
  waitlistCount: 14820,
  verifiedVaidyasCount: 640,
  partnerClinicsCount: 185,
  plantPointsIssued: 2480500,
  activeProgramsCount: 8,
  languagesSupported: 12,
  updatedAt: new Date().toISOString(),
};

function createLocalId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

async function postWithFallback<TInput, TOutput>(
  path: string,
  payload: TInput,
  fallbackFactory: () => TOutput,
): Promise<ApiResponse<TOutput>> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const json = (await response.json()) as ApiResponse<TOutput>;
    if (!response.ok) {
      return json;
    }
    return json;
  } catch {
    // Graceful frontend-first preview mode when @ayoum/api is not running
    return {
      ok: true,
      data: fallbackFactory(),
      source: 'preview-fallback',
    };
  }
}

export async function fetchEcosystemSnapshot(): Promise<ApiResponse<EcosystemSnapshot>> {
  try {
    const response = await fetch(`${API_BASE}/api/v1/ecosystem/snapshot`);
    if (!response.ok) throw new Error('API unavailable');
    return (await response.json()) as ApiResponse<EcosystemSnapshot>;
  } catch {
    return {
      ok: true,
      data: FALLBACK_SNAPSHOT,
      source: 'preview-fallback',
    };
  }
}

export async function submitWaitlist(
  input: WaitlistSignupInput,
): Promise<ApiResponse<SubmissionRecord<WaitlistSignupInput>>> {
  const referenceId = createLocalId('wl');
  const body = new FormData();
  const totalFileBytes = Object.values(input.applicationDetails ?? {}).reduce<number>(
    (total, value) => total + (value instanceof File ? value.size : 0),
    0,
  );
  if (totalFileBytes > MAX_WAITLIST_UPLOAD_BYTES) {
    return {
      ok: false,
      error: { code: 'UPLOAD_TOO_LARGE', message: WAITLIST_UPLOAD_TOO_LARGE_MESSAGE },
    };
  }

  body.append('referenceId', referenceId);
  body.append('joinType', input.joinType);
  body.append('fullName', input.fullName);
  body.append('email', input.email);
  if (input.phone) body.append('phone', input.phone);

  try {
    if (input.applicationDetails) {
      for (const [key, value] of Object.entries(input.applicationDetails)) {
        if (value instanceof File) {
          body.append(key, value, value.name);
        } else if (value !== null && value !== undefined && value !== '') {
          body.append(key, String(value));
        }
      }
    }

    const response = await fetch(`${API_BASE}/api/v1/waitlist/submit`, {
      method: 'POST',
      body,
    });

    if (response.status === 413) {
      return {
        ok: false,
        error: { code: 'UPLOAD_TOO_LARGE', message: WAITLIST_UPLOAD_TOO_LARGE_MESSAGE },
      };
    }

    if (!response.headers.get('content-type')?.includes('application/json')) {
      return {
        ok: false,
        error: {
          code: 'INVALID_SERVER_RESPONSE',
          message: `Unable to submit the form (HTTP ${response.status}). Please try again.`,
        },
      };
    }

    const json = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || !json.success) {
      return {
        ok: false,
        error: {
          code: 'QWIKMAILER_SUBMIT_FAILED',
          message: json.message ?? 'Unable to submit waitlist form. Please try again.',
        },
      };
    }

    return {
      ok: true,
      data: {
        id: referenceId,
        createdAt: new Date().toISOString(),
        status: 'received',
        payload: input,
      },
      source: 'api',
    };
  } catch {
    return {
      ok: false,
      error: {
        code: 'NETWORK_ERROR',
        message: 'Network error while submitting form. Please check your connection and try again.',
      },
    };
  }
}

export function submitVaidyaApplication(
  input: VaidyaApplicationInput,
): Promise<ApiResponse<SubmissionRecord<VaidyaApplicationInput>>> {
  return postWithFallback('/api/v1/vaidyas', input, () => ({
    id: createLocalId('vd'),
    createdAt: new Date().toISOString(),
    status: 'queued_for_review',
    payload: input,
  }));
}

export function submitClinicPartner(
  input: ClinicPartnerInput,
): Promise<ApiResponse<SubmissionRecord<ClinicPartnerInput>>> {
  return postWithFallback('/api/v1/clinics', input, () => ({
    id: createLocalId('cl'),
    createdAt: new Date().toISOString(),
    status: 'queued_for_review',
    payload: input,
  }));
}

export function previewAyurCoach(
  input: AyurCoachQueryInput,
): Promise<ApiResponse<AyurCoachPreviewResponse>> {
  return postWithFallback('/api/v1/ayurcoach/preview', input, () => {
    const lower = input.prompt.toLowerCase();
    const dosha =
      input.dosha !== 'Unknown'
        ? input.dosha
        : lower.includes('sleep') || lower.includes('stress') || lower.includes('anxi')
          ? 'Vata'
          : lower.includes('acid') || lower.includes('heat') || lower.includes('skin')
            ? 'Pitta'
            : lower.includes('weight') || lower.includes('thyroid')
              ? 'Kapha'
              : 'Tridoshic';

    return {
      doshaFocus: dosha,
      summary: `AyurCoach detected a ${dosha} alignment priority and synthesized your preventive Dinacharya ritual.`,
      dinacharyaTips: [
        'Sunrise hydration with warm copper-infused water & 5-minute nasal Pranayama',
        'Main warm meal at solar noon (12:30 PM) with digestive spices for strong Agni',
        'Evening digital sunset at 9:30 PM paired with calming herbal infusion',
      ],
      ritucharyaNote: 'Sync meals and rest with current seasonal shifts to preserve Ojas.',
      plantPointsPotential: 90,
    };
  });
}

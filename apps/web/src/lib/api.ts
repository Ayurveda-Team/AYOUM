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
const QWIKMAILER_FORMS_BASE = 'https://api.qwikmailer.in/v1/forms';
const QWIKMAILER_PRACTITIONER_FORM_ID =
  import.meta.env.VITE_QWIKMAILER_PRACTITIONER_FORM_ID ??
  '54862868-b853-4048-966c-368ccaf78dd5';
const QWIKMAILER_VOLUNTEER_FORM_ID =
  import.meta.env.VITE_QWIKMAILER_VOLUNTEER_FORM_ID ??
  'e8c8086e-8afb-49af-8e93-c04851c24f96';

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
  const formId =
    input.joinType === 'volunteer'
      ? QWIKMAILER_VOLUNTEER_FORM_ID
      : QWIKMAILER_PRACTITIONER_FORM_ID;

  const referenceId = createLocalId('wl');

  const data: Record<string, string> = {
    referenceId,
    fullName: input.fullName,
    email: input.email,
    ...(input.phone ? { phone: input.phone } : {}),
  };
  const files: Array<[string, File]> = [];

  if (input.applicationDetails) {
    for (const [key, value] of Object.entries(input.applicationDetails)) {
      if (value instanceof File) {
        files.push([key, value]);
      } else if (value !== null && value !== undefined && value !== '') {
        data[key] = String(value);
      }
    }
  }

  try {
    // Record a form view in QwikMailer so each submission counts at least 1 view
    await fetch(`${QWIKMAILER_FORMS_BASE}/${formId}/public`).catch(() => undefined);

    const body = files.length > 0 ? new FormData() : JSON.stringify({ data });
    if (body instanceof FormData) {
      for (const [key, value] of Object.entries(data)) {
        body.append(key, value);
      }
      for (const [key, file] of files) {
        body.append(key, file, file.name);
      }
    }

    const response = await fetch(`${QWIKMAILER_FORMS_BASE}/${formId}/submit`, {
      method: 'POST',
      ...(body instanceof FormData ? {} : { headers: { 'Content-Type': 'application/json' } }),
      body,
    });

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

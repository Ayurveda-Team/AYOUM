export const config = { runtime: 'edge' };

const QWIKMAILER_FORMS_BASE = 'https://api.qwikmailer.in/v1/forms';

const FORM_IDS = {
  practitioner: '54862868-b853-4048-966c-368ccaf78dd5',
  volunteer: 'e8c8086e-8afb-49af-8e93-c04851c24f96',
} as const;

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return Response.json(
      { ok: false, error: { code: 'METHOD_NOT_ALLOWED', message: 'Method not allowed.' } },
      { status: 405, headers: { Allow: 'POST' } },
    );
  }

  try {
    const formData = await request.formData();
    const joinType = formData.get('joinType');
    if (joinType !== 'practitioner' && joinType !== 'volunteer') {
      return Response.json(
        { ok: false, error: { code: 'INVALID_JOIN_TYPE', message: 'Invalid application type.' } },
        { status: 400 },
      );
    }

    const upstreamFormData = new FormData();
    for (const [key, value] of formData.entries()) {
      if (key !== 'joinType') upstreamFormData.append(key, value);
    }

    const upstreamResponse = await fetch(
      `${QWIKMAILER_FORMS_BASE}/${FORM_IDS[joinType]}/submit`,
      { method: 'POST', body: upstreamFormData },
    );
    const result = (await upstreamResponse.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!upstreamResponse.ok || !result.success) {
      return Response.json(
        {
          ok: false,
          error: {
            code: 'QWIKMAILER_SUBMIT_FAILED',
            message: result.message ?? 'Unable to submit waitlist form. Please try again.',
          },
        },
        { status: 502 },
      );
    }

    return Response.json({ success: true, message: result.message }, { status: 201 });
  } catch {
    return Response.json(
      {
        ok: false,
        error: {
          code: 'NETWORK_ERROR',
          message: 'Unable to reach the form service. Please try again.',
        },
      },
      { status: 502 },
    );
  }
}

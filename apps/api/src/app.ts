import cors from 'cors';
import express, { type Request, type Response } from 'express';
import multer from 'multer';
import {
  AyurCoachQuerySchema,
  ClinicPartnerSchema,
  VaidyaApplicationSchema,
  WaitlistSignupSchema,
  type ApiResponse,
} from '@ayoum/shared';
import { InMemoryEcosystemRepository, type IEcosystemRepository } from './repositories/ecosystem.repository.js';
import { generateAyurCoachPreview } from './services/ayurcoach.service.js';

export function createApp(repository: IEcosystemRepository = new InMemoryEcosystemRepository()) {
  const app = express();
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
  });

  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'ayoum-api',
      persistence: 'in-memory-scaffold',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/v1/ecosystem/snapshot', async (_req: Request, res: Response) => {
    const snapshot = await repository.getSnapshot();
    const body: ApiResponse<typeof snapshot> = { ok: true, data: snapshot, source: 'api' };
    res.json(body);
  });

  app.post('/api/v1/waitlist', async (req: Request, res: Response) => {
    const parsed = WaitlistSignupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Invalid waitlist payload',
          details: parsed.error.flatten(),
        },
      });
      return;
    }

    const record = await repository.addWaitlistEntry(parsed.data);
    res.status(201).json({ ok: true, data: record, source: 'api' });
  });

  app.post('/api/v1/waitlist/submit', upload.any(), async (req: Request, res: Response) => {
    const formId =
      req.body.joinType === 'volunteer'
        ? process.env.VITE_QWIKMAILER_VOLUNTEER_FORM_ID ?? 'e8c8086e-8afb-49af-8e93-c04851c24f96'
        : process.env.VITE_QWIKMAILER_PRACTITIONER_FORM_ID ?? '54862868-b853-4048-966c-368ccaf78dd5';

    const upstreamBody = new FormData();
    for (const [key, value] of Object.entries(req.body)) {
      if (typeof value === 'string') {
        upstreamBody.append(key, value);
      }
    }

    const uploadedFiles = (req.files as Express.Multer.File[] | undefined) ?? [];
    for (const file of uploadedFiles) {
      const bytes = new Uint8Array(
        file.buffer.buffer.slice(
          file.buffer.byteOffset,
          file.buffer.byteOffset + file.buffer.byteLength,
        ) as ArrayBuffer,
      );
      const blob = new Blob([bytes], { type: file.mimetype });
      upstreamBody.append(file.fieldname, blob, file.originalname);
    }

    try {
      const upstreamResponse = await fetch(`https://api.qwikmailer.in/v1/forms/${formId}/submit`, {
        method: 'POST',
        body: upstreamBody,
      });
      const json = (await upstreamResponse.json()) as { success?: boolean; message?: string };

      if (!upstreamResponse.ok || !json.success) {
        res.status(502).json({
          ok: false,
          error: {
            code: 'QWIKMAILER_SUBMIT_FAILED',
            message: json.message ?? 'Unable to submit waitlist form. Please try again.',
          },
        });
        return;
      }

      res.status(201).json({
        ok: true,
        data: {
          id: typeof req.body.referenceId === 'string'
            ? req.body.referenceId
            : `wl_${Math.random().toString(36).slice(2, 10)}`,
          createdAt: new Date().toISOString(),
          status: 'received',
          payload: req.body,
        },
        source: 'api',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: {
          code: 'NETWORK_ERROR',
          message: 'Unable to reach the form service. Please try again.',
        },
      });
    }
  });

  app.post('/api/v1/vaidyas', async (req: Request, res: Response) => {
    const parsed = VaidyaApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Invalid Vaidya application payload',
          details: parsed.error.flatten(),
        },
      });
      return;
    }

    const record = await repository.addVaidyaApplication(parsed.data);
    res.status(201).json({ ok: true, data: record, source: 'api' });
  });

  app.post('/api/v1/clinics', async (req: Request, res: Response) => {
    const parsed = ClinicPartnerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Invalid clinic partnership payload',
          details: parsed.error.flatten(),
        },
      });
      return;
    }

    const record = await repository.addClinicPartner(parsed.data);
    res.status(201).json({ ok: true, data: record, source: 'api' });
  });

  app.post('/api/v1/ayurcoach/preview', (req: Request, res: Response) => {
    const parsed = AyurCoachQuerySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: parsed.error.issues[0]?.message ?? 'Invalid AyurCoach prompt',
          details: parsed.error.flatten(),
        },
      });
      return;
    }

    const response = generateAyurCoachPreview(parsed.data);
    res.json({ ok: true, data: response, source: 'api' });
  });

  return app;
}

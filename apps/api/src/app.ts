import cors from 'cors';
import express, { type Request, type Response } from 'express';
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

import { randomUUID } from 'node:crypto';
import type {
  ClinicPartnerInput,
  EcosystemSnapshot,
  SubmissionRecord,
  VaidyaApplicationInput,
  WaitlistSignupInput,
} from '@ayoum/shared';

/**
 * Persistence boundary for AYOUM ecosystem intake and telemetry.
 * Swap InMemoryEcosystemRepository with PrismaEcosystemRepository when connecting PostgreSQL.
 */
export interface IEcosystemRepository {
  getSnapshot(): Promise<EcosystemSnapshot>;
  addWaitlistEntry(input: WaitlistSignupInput): Promise<SubmissionRecord<WaitlistSignupInput>>;
  addVaidyaApplication(
    input: VaidyaApplicationInput,
  ): Promise<SubmissionRecord<VaidyaApplicationInput>>;
  addClinicPartner(input: ClinicPartnerInput): Promise<SubmissionRecord<ClinicPartnerInput>>;
  listWaitlist(): Promise<SubmissionRecord<WaitlistSignupInput>[]>;
}

export class InMemoryEcosystemRepository implements IEcosystemRepository {
  private waitlist: SubmissionRecord<WaitlistSignupInput>[] = [];
  private vaidyas: SubmissionRecord<VaidyaApplicationInput>[] = [];
  private clinics: SubmissionRecord<ClinicPartnerInput>[] = [];

  private baseSnapshot = {
    waitlistCount: 14820,
    verifiedVaidyasCount: 640,
    partnerClinicsCount: 185,
    plantPointsIssued: 2480500,
    activeProgramsCount: 8,
    languagesSupported: 12,
  };

  async getSnapshot(): Promise<EcosystemSnapshot> {
    return {
      waitlistCount: this.baseSnapshot.waitlistCount + this.waitlist.length,
      verifiedVaidyasCount: this.baseSnapshot.verifiedVaidyasCount + this.vaidyas.length,
      partnerClinicsCount: this.baseSnapshot.partnerClinicsCount + this.clinics.length,
      plantPointsIssued: this.baseSnapshot.plantPointsIssued + this.waitlist.length * 50,
      activeProgramsCount: this.baseSnapshot.activeProgramsCount,
      languagesSupported: this.baseSnapshot.languagesSupported,
      updatedAt: new Date().toISOString(),
    };
  }

  async addWaitlistEntry(
    input: WaitlistSignupInput,
  ): Promise<SubmissionRecord<WaitlistSignupInput>> {
    const record: SubmissionRecord<WaitlistSignupInput> = {
      id: `wl_${randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      status: 'received',
      payload: input,
    };
    this.waitlist.push(record);
    return record;
  }

  async addVaidyaApplication(
    input: VaidyaApplicationInput,
  ): Promise<SubmissionRecord<VaidyaApplicationInput>> {
    const record: SubmissionRecord<VaidyaApplicationInput> = {
      id: `vd_${randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      status: 'queued_for_review',
      payload: input,
    };
    this.vaidyas.push(record);
    return record;
  }

  async addClinicPartner(input: ClinicPartnerInput): Promise<SubmissionRecord<ClinicPartnerInput>> {
    const record: SubmissionRecord<ClinicPartnerInput> = {
      id: `cl_${randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      status: 'queued_for_review',
      payload: input,
    };
    this.clinics.push(record);
    return record;
  }

  async listWaitlist(): Promise<SubmissionRecord<WaitlistSignupInput>[]> {
    return [...this.waitlist];
  }
}

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, CheckCircle2, Loader2, Stethoscope, Upload, UserPlus, X } from 'lucide-react';
import type { IntakeRole } from '@ayoum/shared';
import { submitClinicPartner, submitVaidyaApplication, submitWaitlist } from '../lib/api';

interface IntakeModalProps {
  isOpen: boolean;
  role: IntakeRole;
  onChangeRole: (role: IntakeRole) => void;
  onClose: () => void;
  onSuccess: () => void;
}

type WaitlistJoinType = '' | 'practitioner' | 'volunteer';

const PRACTITIONER_AREAS = [
  'Ayurveda',
  'Homeopathy',
  'Siddha',
  'Yoga',
  'Other coaches',
  'Nutritionist',
  'Meditation expert',
];

const VAIDYA_SPECIALIZATIONS = [
  'Kayachikitsa (Internal Medicine)',
  'Panchakarma',
  'Metabolic & Lifestyle Disorders',
  "Stri Roga & Prasuti Tantra (Women's & Garbh Sanskar)",
  'Nadi Pariksha & Preventive Care',
  'Asthi & Sandhi (Joint Health)',
];

const MONTHLY_PATIENT_BANDS = [
  'Under 200 patients / month',
  '200 – 500 patients / month',
  '500 – 1,500 patients / month',
  '1,500+ patients / month',
];

interface FileFieldProps {
  label: string;
  file: File | null;
  accept: string;
  required?: boolean;
  onChange: (file: File | null) => void;
}

function FileUploadField({ label, file, accept, required, onChange }: FileFieldProps) {
  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.files?.[0] ?? null);
  };
  const formats = accept
    .split(',')
    .map((ext) => ext.trim().replace(/^\./, '').toUpperCase())
    .join(', ');
  return (
    <div>
      <label className="mb-1 block text-[11px] font-semibold tracking-wide text-[#9BB0A3]">
        {label}
      </label>
      <label className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed border-white/20 bg-[#040A07] px-3.5 py-2.5 text-xs text-[#C7D8CD] transition-colors hover:border-emerald-400/50">
        <span className="truncate">{file ? file.name : `Choose file (${formats})...`}</span>
        <Upload className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
        <input type="file" accept={accept} required={required} onChange={handleFile} className="sr-only" />
      </label>
    </div>
  );
}

export function IntakeModal({
  isOpen,
  role,
  onChangeRole,
  onClose,
  onSuccess,
}: IntakeModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; status: string } | null>(null);

  // 1. Join Waitlist mode selector (empty initially until user picks)
  const [joinType, setJoinType] = useState<WaitlistJoinType>('');

  // 1b. Register as Practitioner (inside Join Waitlist)
  const [prName, setPrName] = useState('');
  const [prAge, setPrAge] = useState('');
  const [prGmail, setPrGmail] = useState('');
  const [prMobile, setPrMobile] = useState('');
  const [prGovId, setPrGovId] = useState<File | null>(null);
  const [prCollege, setPrCollege] = useState('');
  const [prRegNo, setPrRegNo] = useState('');
  const [prMarksheet, setPrMarksheet] = useState<File | null>(null);
  const [prPhoto, setPrPhoto] = useState<File | null>(null);
  const [prResume, setPrResume] = useState<File | null>(null);
  const [prCurrentDetails, setPrCurrentDetails] = useState('');
  const [prArea, setPrArea] = useState(PRACTITIONER_AREAS[0]);

  // 1c. Register as Volunteer Student (inside Join Waitlist)
  const [vsName, setVsName] = useState('');
  const [vsEmail, setVsEmail] = useState('');
  const [vsMobile, setVsMobile] = useState('');
  const [vsCollege, setVsCollege] = useState('');
  const [vsBatch, setVsBatch] = useState('');
  const [vsResume, setVsResume] = useState<File | null>(null);
  const [vsInterest, setVsInterest] = useState('');
  const [vsSkills, setVsSkills] = useState('');
  const [vsSocialLink, setVsSocialLink] = useState('');
  const [vsSocialShot, setVsSocialShot] = useState<File | null>(null);
  const [vsContribute, setVsContribute] = useState('');
  const [vsGovId, setVsGovId] = useState<File | null>(null);

  // 2. Register as Vaidya state
  const [vdName, setVdName] = useState('');
  const [vdEmail, setVdEmail] = useState('');
  const [vdPhone, setVdPhone] = useState('');
  const [vdCity, setVdCity] = useState('');
  const [vdQual, setVdQual] = useState('');
  const [vdReg, setVdReg] = useState('');
  const [vdExp, setVdExp] = useState('');
  const [vdSpec, setVdSpec] = useState(VAIDYA_SPECIALIZATIONS[0]);
  const [vdLanguages, setVdLanguages] = useState<string[]>(['English', 'Hindi']);

  // 3. Partner Your Clinic state
  const [clName, setClName] = useState('');
  const [clContact, setClContact] = useState('');
  const [clEmail, setClEmail] = useState('');
  const [clPhone, setClPhone] = useState('');
  const [clCity, setClCity] = useState('');
  const [clDocs, setClDocs] = useState('2');
  const [clMonthlyPatients, setClMonthlyPatients] = useState(MONTHLY_PATIENT_BANDS[1]);

  const toggleVaidyaLanguage = (lang: string) => {
    setVdLanguages((prev) =>
      prev.includes(lang) ? (prev.length > 1 ? prev.filter((l) => l !== lang) : prev) : [...prev, lang],
    );
  };

  const resetWaitlistFields = () => {
    setJoinType('');
    setPrName('');
    setPrAge('');
    setPrGmail('');
    setPrMobile('');
    setPrGovId(null);
    setPrCollege('');
    setPrRegNo('');
    setPrMarksheet(null);
    setPrPhoto(null);
    setPrResume(null);
    setPrCurrentDetails('');
    setPrArea(PRACTITIONER_AREAS[0]);
    setVsName('');
    setVsEmail('');
    setVsMobile('');
    setVsCollege('');
    setVsBatch('');
    setVsResume(null);
    setVsInterest('');
    setVsSkills('');
    setVsSocialLink('');
    setVsSocialShot(null);
    setVsContribute('');
    setVsGovId(null);
  };

  const resetAndClose = () => {
    setReceipt(null);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    if (role === 'waitlist') {
      if (!joinType) {
        setSubmitting(false);
        setError('Please select how you would like to join.');
        return;
      }
      if (joinType === 'practitioner') {
        const res = await submitWaitlist({
          fullName: prName,
          email: prGmail,
          phone: prMobile,
          primaryGoal: prArea,
          preferredLanguage: 'English',
          whatsappOptIn: true,
          joinType: 'practitioner',
          applicationDetails: {
            age: prAge,
            college: prCollege,
            registrationNumber: prRegNo,
            currentEmploymentDetails: prCurrentDetails,
            areaOfPractice: prArea,
            governmentIdFile: prGovId,
            finalMarksheetOrPracticeProofFile: prMarksheet,
            passportPhotoFile: prPhoto,
            resumeFile: prResume,
          },
        });
        setSubmitting(false);
        if (!res.ok) {
          setError(res.error.message);
          return;
        }
        resetWaitlistFields();
        setReceipt({ id: res.data.id, status: res.data.status });
        onSuccess();
        return;
      }

      const res = await submitWaitlist({
        fullName: vsName,
        email: vsEmail,
        phone: vsMobile,
        primaryGoal: vsInterest,
        preferredLanguage: 'English',
        whatsappOptIn: true,
        joinType: 'volunteer',
        applicationDetails: {
          college: vsCollege,
          batch: vsBatch,
          areaOfInterest: vsInterest,
          skills: vsSkills,
          socialMediaLink: vsSocialLink,
          contributionParagraph: vsContribute,
          resumeFile: vsResume,
          socialScreenshotFile: vsSocialShot,
          governmentPhotoIdFile: vsGovId,
        },
      });
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error.message);
        return;
      }
      resetWaitlistFields();
      setReceipt({ id: res.data.id, status: res.data.status });
      onSuccess();
      return;
    }

    if (role === 'vaidya') {
      const res = await submitVaidyaApplication({
        fullName: vdName,
        email: vdEmail,
        phone: vdPhone,
        qualification: vdQual,
        registrationNumber: vdReg,
        yearsExperience: Number(vdExp || 0),
        specializations: [vdSpec],
        city: vdCity,
        languages: vdLanguages,
      });
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error.message);
        return;
      }
      setReceipt({ id: res.data.id, status: res.data.status });
      onSuccess();
      return;
    }

    const res = await submitClinicPartner({
      clinicName: clName,
      contactName: clContact,
      email: clEmail,
      phone: clPhone,
      city: clCity,
      practitionerCount: Math.max(1, Number(clDocs || 1)),
      monthlyPatients: clMonthlyPatients,
      interestedModules: ['ClinicOS CRM', 'WhatsApp Automation'],
    });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error.message);
      return;
    }
    setReceipt({ id: res.data.id, status: res.data.status });
    onSuccess();
  };

  const inputCls =
    'w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-2.5 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none';
  const labelCls = 'mb-1 block text-[11px] font-semibold tracking-wide text-[#9BB0A3]';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-emerald-400/25 bg-[#08150E] shadow-2xl"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close modal"
              className="cursor-pointer absolute right-5 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#08150E]/90 text-[#A8BCB0] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              data-lenis-prevent
              className="modal-scroll max-h-[90vh] overflow-y-auto overscroll-contain p-6 sm:p-8"
            >

            <div className="mb-6 flex flex-wrap gap-2 pr-8">
              {[
                { id: 'waitlist' as IntakeRole, label: 'Join Waitlist', icon: UserPlus },
                { id: 'vaidya' as IntakeRole, label: 'Register as Vaidya', icon: Stethoscope },
                { id: 'clinic' as IntakeRole, label: 'Partner Your Clinic', icon: Building2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = role === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setError(null);
                      onChangeRole(tab.id);
                    }}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-emerald-400 text-[#04140C]'
                        : 'border border-white/10 bg-white/5 text-[#B2C4B8]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {receipt ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h3 className="font-serif-luxury mt-4 text-3xl font-semibold text-[#F4F6F0]">
                  Welcome to AYOUM
                </h3>
                <p className="mt-2 text-sm text-[#A8BCB0]">
                  Your submission has been recorded cleanly in our ecosystem intake service.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="cursor-pointer rounded-full bg-emerald-400 px-6 py-2.5 text-xs font-semibold tracking-wider text-[#04140C] uppercase"
                  >
                    Return to Page
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {role === 'waitlist' && (
                  <>
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#F4F6F0]">
                        Join Waitlist
                      </h3>
                      <p className="mt-1 text-xs text-[#9BB0A3]">
                        Select how you would like to join the AYOUM ecosystem.
                      </p>
                    </div>

                    <div>
                      <label className={labelCls}>How would you like to join? *</label>
                      <select
                        required
                        value={joinType}
                        onChange={(e) => setJoinType(e.target.value as WaitlistJoinType)}
                        className={inputCls}
                      >
                        <option value="" disabled>
                          Select an option...
                        </option>
                        <option value="practitioner">Register as Practitioner</option>
                        <option value="volunteer">Register as Volunteer Student</option>
                      </select>
                    </div>

                    {joinType === 'practitioner' && (
                      <>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className={labelCls}>Name *</label>
                            <input
                              required
                              value={prName}
                              onChange={(e) => setPrName(e.target.value)}
                              placeholder="Full Name"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Age *</label>
                            <input
                              required
                              type="number"
                              min={18}
                              max={90}
                              value={prAge}
                              onChange={(e) => setPrAge(e.target.value)}
                              placeholder="Age"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Gmail *</label>
                            <input
                              required
                              type="email"
                              value={prGmail}
                              onChange={(e) => setPrGmail(e.target.value)}
                              placeholder="name@gmail.com"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Registered mobile number *</label>
                            <input
                              required
                              value={prMobile}
                              onChange={(e) => setPrMobile(e.target.value)}
                              placeholder="+91 98XXXXXXXX"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>College *</label>
                            <input
                              required
                              value={prCollege}
                              onChange={(e) => setPrCollege(e.target.value)}
                              placeholder="College / Institution name"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Registration Number *</label>
                            <input
                              required
                              value={prRegNo}
                              onChange={(e) => setPrRegNo(e.target.value)}
                              placeholder="Registration Number"
                              className={inputCls}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelCls}>Choose area of practice *</label>
                          <select
                            value={prArea}
                            onChange={(e) => setPrArea(e.target.value)}
                            className={inputCls}
                          >
                            {PRACTITIONER_AREAS.map((area) => (
                              <option key={area} value={area}>
                                {area}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className={labelCls}>If employed then Current details</label>
                          <input
                            value={prCurrentDetails}
                            onChange={(e) => setPrCurrentDetails(e.target.value)}
                            placeholder="Organization / Role (optional)"
                            className={inputCls}
                          />
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <FileUploadField
                            label="Valid ID issued by government *"
                            file={prGovId}
                            accept=".pdf,.jpg,.jpeg,.png"
                            required
                            onChange={setPrGovId}
                          />
                          <FileUploadField
                            label="Final Marksheet / proof of Practice *"
                            file={prMarksheet}
                            accept=".pdf,.jpg,.jpeg,.png"
                            required
                            onChange={setPrMarksheet}
                          />
                          <FileUploadField
                            label="Passport size photo *"
                            file={prPhoto}
                            accept=".jpg,.jpeg,.png"
                            required
                            onChange={setPrPhoto}
                          />
                          <FileUploadField
                            label="Resume *"
                            file={prResume}
                            accept=".pdf,.doc,.docx"
                            required
                            onChange={setPrResume}
                          />
                        </div>
                      </>
                    )}

                    {joinType === 'volunteer' && (
                      <>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className={labelCls}>Name *</label>
                            <input
                              required
                              value={vsName}
                              onChange={(e) => setVsName(e.target.value)}
                              placeholder="Full Name"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Email *</label>
                            <input
                              required
                              type="email"
                              value={vsEmail}
                              onChange={(e) => setVsEmail(e.target.value)}
                              placeholder="you@example.com"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Mobile number *</label>
                            <input
                              required
                              value={vsMobile}
                              onChange={(e) => setVsMobile(e.target.value)}
                              placeholder="+91 98XXXXXXXX"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>College *</label>
                            <input
                              required
                              value={vsCollege}
                              onChange={(e) => setVsCollege(e.target.value)}
                              placeholder="College / University"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Batch *</label>
                            <input
                              required
                              value={vsBatch}
                              onChange={(e) => setVsBatch(e.target.value)}
                              placeholder="e.g. 2023 – 2027"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Area of interest *</label>
                            <input
                              required
                              value={vsInterest}
                              onChange={(e) => setVsInterest(e.target.value)}
                              placeholder="e.g. Ayurveda Research, Community"
                              className={inputCls}
                            />
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className={labelCls}>Skills *</label>
                            <input
                              required
                              value={vsSkills}
                              onChange={(e) => setVsSkills(e.target.value)}
                              placeholder="e.g. marketing, designing, blogging, influencer"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Social Media handle LINK *</label>
                            <input
                              required
                              type="url"
                              value={vsSocialLink}
                              onChange={(e) => setVsSocialLink(e.target.value)}
                              placeholder="https://instagram.com/..."
                              className={inputCls}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelCls}>How you want to contribute *</label>
                          <textarea
                            required
                            rows={3}
                            value={vsContribute}
                            onChange={(e) => setVsContribute(e.target.value)}
                            placeholder="Write a short paragraph..."
                            className={inputCls}
                          />
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                          <FileUploadField
                            label="Resume *"
                            file={vsResume}
                            accept=".pdf,.doc,.docx"
                            required
                            onChange={setVsResume}
                          />
                          <FileUploadField
                            label="Social Media Screenshot *"
                            file={vsSocialShot}
                            accept=".jpg,.jpeg,.png"
                            required
                            onChange={setVsSocialShot}
                          />
                          <FileUploadField
                            label="Valid photo ID (Govt) *"
                            file={vsGovId}
                            accept=".pdf,.jpg,.jpeg,.png"
                            required
                            onChange={setVsGovId}
                          />
                        </div>
                      </>
                    )}
                  </>
                )}

                {role === 'vaidya' && (
                  <>
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#F4F6F0]">
                        Register as Vaidya
                      </h3>
                      <p className="mt-1 text-xs text-[#9BB0A3]">
                        Join the Verified Vaidya Network for teleconsultation &amp; authentic
                        Ayurvedic guidance.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>Full Name *</label>
                        <input
                          required
                          value={vdName}
                          onChange={(e) => setVdName(e.target.value)}
                          placeholder="Dr. Full Name"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Email Address *</label>
                        <input
                          required
                          type="email"
                          value={vdEmail}
                          onChange={(e) => setVdEmail(e.target.value)}
                          placeholder="doctor@example.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Phone / WhatsApp *</label>
                        <input
                          required
                          value={vdPhone}
                          onChange={(e) => setVdPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Practice City *</label>
                        <input
                          required
                          value={vdCity}
                          onChange={(e) => setVdCity(e.target.value)}
                          placeholder="City"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Ayurveda Qualification *</label>
                        <input
                          required
                          value={vdQual}
                          onChange={(e) => setVdQual(e.target.value)}
                          placeholder="e.g. BAMS, MD (Ayurveda)"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>NCISM / Council Reg. No *</label>
                        <input
                          required
                          value={vdReg}
                          onChange={(e) => setVdReg(e.target.value)}
                          placeholder="Registration Number"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Primary Specialization *</label>
                        <select
                          value={vdSpec}
                          onChange={(e) => setVdSpec(e.target.value)}
                          className={inputCls}
                        >
                          {VAIDYA_SPECIALIZATIONS.map((spec) => (
                            <option key={spec} value={spec}>
                              {spec}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Years of Clinical Experience *</label>
                        <input
                          required
                          type="number"
                          min={0}
                          max={70}
                          value={vdExp}
                          onChange={(e) => setVdExp(e.target.value)}
                          placeholder="e.g. 5"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>Consultation Languages</label>
                      <div className="flex flex-wrap gap-2">
                        {['English', 'Hindi', 'Marathi', 'Tamil', 'Kannada', 'Gujarati'].map(
                          (lang) => {
                            const selected = vdLanguages.includes(lang);
                            return (
                              <button
                                key={lang}
                                type="button"
                                onClick={() => toggleVaidyaLanguage(lang)}
                                className={`cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors ${
                                  selected
                                    ? 'border-emerald-400 bg-emerald-400/15 font-semibold text-emerald-200'
                                    : 'border-white/12 bg-[#040A07] text-[#9BB0A3]'
                                }`}
                              >
                                {lang}
                              </button>
                            );
                          },
                        )}
                      </div>
                    </div>
                  </>
                )}

                {role === 'clinic' && (
                  <>
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-semibold text-[#F4F6F0]">
                        Partner Your Clinic
                      </h3>
                      <p className="mt-1 text-xs text-[#9BB0A3]">
                        Onboard onto Ayoum ClinicOS - Complete CRM and Practice Management Solution.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>Clinic / Hospital Name *</label>
                        <input
                          required
                          value={clName}
                          onChange={(e) => setClName(e.target.value)}
                          placeholder="Ayurveda Clinic Name"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Founder / Director Name *</label>
                        <input
                          required
                          value={clContact}
                          onChange={(e) => setClContact(e.target.value)}
                          placeholder="Contact Person"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Official Email *</label>
                        <input
                          required
                          type="email"
                          value={clEmail}
                          onChange={(e) => setClEmail(e.target.value)}
                          placeholder="clinic@example.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Phone / WhatsApp *</label>
                        <input
                          required
                          value={clPhone}
                          onChange={(e) => setClPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>City *</label>
                        <input
                          required
                          value={clCity}
                          onChange={(e) => setClCity(e.target.value)}
                          placeholder="City"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Number of Vaidyas / Practitioners *</label>
                        <input
                          required
                          type="number"
                          min={1}
                          max={500}
                          value={clDocs}
                          onChange={(e) => setClDocs(e.target.value)}
                          placeholder="e.g. 3"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>Monthly Patient Volume</label>
                      <select
                        value={clMonthlyPatients}
                        onChange={(e) => setClMonthlyPatients(e.target.value)}
                        className={inputCls}
                      >
                        {MONTHLY_PATIENT_BANDS.map((band) => (
                          <option key={band} value={band}>
                            {band}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {error && <p className="text-xs text-rose-400">{error}</p>}

                {(role !== 'waitlist' || joinType !== '') && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#04140C] uppercase transition-all hover:bg-emerald-300 disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Submit Application'
                    )}
                  </button>
                )}
              </form>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

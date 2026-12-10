import { useState, type FormEvent } from 'react';
import { submitClinicPartner, submitWaitlist } from '../lib/api';

type Audience = 'vaidya' | 'student' | 'clinic';

const AUDIENCES: Record<
  Audience,
  {
    label: string;
    headline: string;
    lede: string;
    problem: string;
    contrast: string;
    benefits: { title: string; description: string }[];
    action: string;
  }
> = {
  vaidya: {
    label: 'For vaidyas',
    headline: 'Your knowledge is centuries deep. Your reach should not be one clinic wide.',
    lede: 'Something is being prepared for those who heal. We are not saying more yet. Founding vaidyas will see it first.',
    problem: 'The world is looking for what you already know.',
    contrast: 'The systems built for it were never built for you.',
    benefits: [
      { title: 'Founding vaidya status.', description: 'Your name stays with AYOUM from day one.' },
      { title: 'First place in line.', description: 'Early members step in before the public does.' },
      { title: 'Founding terms, locked in.', description: 'What you receive now is not offered later.' },
      { title: 'A voice in what gets built.', description: 'We design the next chapter with vaidyas, not around them.' },
    ],
    action: 'Join as a founding vaidya',
  },
  student: {
    label: 'For students',
    headline: 'Years of study. A degree. And still no clear path.',
    lede: 'A founding cohort of Ayurveda students is forming, and its members will not be waiting for their careers to begin.',
    problem: 'You were taught the science.',
    contrast: 'Nobody showed you where the future of it is being built.',
    benefits: [
      { title: 'Earn while you learn.', description: 'Founding students get early paid opportunities as AYOUM grows.' },
      { title: 'Learn beside founding vaidyas.', description: 'Real guidance from practitioners, not only textbooks.' },
      { title: 'A head start nobody else has.', description: 'Your name and experience are on the inside before launch.' },
      { title: 'Founding cohort certificate.', description: 'Proof that you were here at the beginning.' },
    ],
    action: 'Join the founding cohort',
  },
  clinic: {
    label: 'For clinics',
    headline: 'Excellent care is hard to find. Yours should not be.',
    lede: 'A select group of clinics will stand at the opening of something new. Founding places are limited, and each one is reviewed personally.',
    problem: 'Your clinic holds trust built over years.',
    contrast: 'The people who need it are searching somewhere else.',
    benefits: [
      { title: 'Founding clinic partner.', description: 'Recognised from the first day, permanently.' },
      { title: 'Priority onboarding.', description: 'Our team works with you personally, ahead of everyone else.' },
      { title: 'Shape what is built for clinics.', description: 'Your needs go into the design, not into a support queue.' },
      { title: 'First access to what comes next.', description: 'You see it, and use it, before it is public.' },
    ],
    action: 'Reserve a founding clinic place',
  },
};

function formValue(data: FormData, name: string): string {
  return String(data.get(name) ?? '').trim();
}

export function FoundingMembersSection() {
  const [audience, setAudience] = useState<Audience>('vaidya');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);
  const content = AUDIENCES[audience];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    setError(false);
    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = formValue(data, 'name');
    const email = formValue(data, 'email');
    const phone = formValue(data, 'phone');
    const location = formValue(data, 'city');

    const result =
      audience === 'clinic'
        ? await submitClinicPartner({
            clinicName: formValue(data, 'clinic'),
            contactName: fullName,
            email,
            phone,
            city: location,
            practitionerCount: Number(formValue(data, 'size')),
            interestedModules: ['ClinicOS CRM', 'WhatsApp Automation'],
          })
        : await submitWaitlist({
            fullName,
            email,
            phone,
            city: location,
            preferredLanguage: 'English',
            whatsappOptIn: true,
            joinType: audience === 'student' ? 'volunteer' : 'practitioner',
            applicationDetails:
              audience === 'student'
                ? {
                    cohort: 'founding-student',
                    college: formValue(data, 'college'),
                    currentStage: formValue(data, 'year'),
                    cityAndCountry: location,
                  }
                : {
                    cohort: 'founding-vaidya',
                    practice: formValue(data, 'practice'),
                    cityAndCountry: location,
                  },
          });

    setSubmitting(false);
    if (!result.ok) {
      setError(true);
      setMessage(result.error.message);
      return;
    }

    form.reset();
    setMessage('You are on the list. We will write to you personally when your founding place opens.');
  };

  return (
    <section
      id="founding-members"
      className="relative overflow-hidden bg-gradient-to-b from-[#040A07] via-[#06120C] to-[#040A07] px-6 py-14 text-[#F4F6F0] sm:px-10 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(16,185,129,0.12),transparent_68%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-emerald-300 uppercase">
              AYOUM Founding Members
            </p>
            <h2 className="font-serif-luxury mt-3 text-4xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl">
              A place at the beginning.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
          {(Object.keys(AUDIENCES) as Audience[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setAudience(key);
                setMessage('');
              }}
              aria-pressed={audience === key}
              className={`relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                audience === key
                  ? 'border-emerald-400 text-[#F4F6F0] bg-[#0B3B2B] shadow-[0_0_20px_rgba(52,211,153,0.2)]'
                  : 'border-white/12 bg-[#07130D] text-[#A8BCB0] hover:border-emerald-400/40'
              }`}
            >
              {AUDIENCES[key].label}
            </button>
          ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="font-serif-luxury text-3xl leading-tight font-medium text-[#F4F6F0] sm:text-5xl lg:col-span-7">
            {content.headline}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A8BCB0] sm:text-base lg:col-span-5">
            {content.lede}
          </p>
        </div>

        <section className="relative mt-12 overflow-hidden rounded-[2rem] border border-emerald-300/20 bg-gradient-to-br from-[#0D4432] via-[#082E22] to-[#051B14] p-8 shadow-2xl sm:p-10">
          <span className="font-condensed-hero text-3xl font-bold text-emerald-200/80">01</span>
          <p className="font-serif-luxury mt-5 max-w-4xl text-2xl leading-relaxed font-medium text-[#F4F6F0] sm:text-3xl">
            {content.problem}
            <span className="mt-1 block text-emerald-100/70">{content.contrast}</span>
          </p>
        </section>

        <section id="founding-benefits" className="mt-14 scroll-mt-24">
          <h2 className="font-serif-luxury text-3xl font-medium text-[#F4F6F0]">
            What founding members receive
          </h2>
          <ul className="mt-7 grid gap-4 md:grid-cols-2">
            {content.benefits.map((benefit, index) => (
              <li
                key={benefit.title}
                className="rounded-3xl border border-white/10 bg-[#07130D]/80 p-6 transition-colors hover:border-emerald-400/30 hover:bg-[#0A2117]"
              >
                <span className="font-condensed-hero text-2xl font-bold text-amber-300/80">
                  0{index + 1}
                </span>
                <h3 className="font-serif-luxury mt-4 text-2xl font-medium text-[#F4F6F0]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8BCB0]">{benefit.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-[2rem] border border-white/10 bg-[#07130D]/80 p-7 sm:p-10">
          <h2 className="font-serif-luxury text-3xl font-medium text-[#F4F6F0]">
            How founding access works
          </h2>
          <ol className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ['You apply.', 'Two minutes, no payment.'],
              ['We invite in small groups.', 'Quality over numbers, so every founding member is seen.'],
              ['You enter first.', 'You see what AYOUM is while the doors are still closed to everyone else.'],
            ].map(([title, detail], index) => (
              <li key={title} className="border-t border-emerald-300/20 pt-5 leading-relaxed">
                <span className="font-condensed-hero text-3xl font-bold text-emerald-300/80">
                  0{index + 1}
                </span>
                <h3 className="font-serif-luxury mt-3 text-xl font-medium text-[#F4F6F0]">{title}</h3>
                <p className="mt-2 text-sm text-[#A8BCB0]">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="font-serif-luxury mb-6 text-3xl font-medium text-[#F4F6F0]">
            Questions we can answer
          </h2>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#07130D]/80 px-6 sm:px-8">
            {[
              [
                'What is AYOUM?',
                'A new kind of home for Ayurveda, built for the next decade. Founding members learn the rest first, and in person.',
              ],
              [
                'Does it cost anything to join the waitlist?',
                'No. Applying is free and carries no obligation.',
              ],
              [
                'When does it open?',
                'Founding groups open soon. Everyone on the list hears from us directly, never through a public announcement first.',
              ],
            ].map(([question, answer]) => (
              <details key={question} className="border-b border-white/10 py-5 last:border-0">
                <summary className="cursor-pointer font-medium text-[#F4F6F0]">{question}</summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A8BCB0]">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <form
          id="founding-apply"
          onSubmit={(event) => void handleSubmit(event)}
          className="mx-auto mt-14 max-w-3xl scroll-mt-24 rounded-[2rem] border border-emerald-300/20 bg-[#07130D]/90 p-7 text-left shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-10"
        >
          <h2 className="font-serif-luxury text-center text-3xl font-medium text-[#F4F6F0]">
            {audience === 'vaidya'
              ? 'Be there before it is obvious.'
              : audience === 'student'
                ? 'Start your career before your classmates know it exists.'
                : 'Take your place before the doors open.'}
          </h2>
          <p className="mt-2 mb-7 text-center text-sm text-[#A8BCB0]">
            Free to apply. Places open in small groups.
          </p>

          <div className="grid gap-x-5 sm:grid-cols-2">
          {audience === 'clinic' && (
            <label className="mb-4 block text-sm font-medium sm:col-span-2">
              Clinic / centre name
              <input
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
                name="clinic"
                placeholder="Name of your clinic"
                required
              />
            </label>
          )}
          <label className="mb-4 block text-sm font-medium">
            {audience === 'clinic' ? 'Your name' : 'Full name'}
            <input
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
              name="name"
              placeholder={audience === 'student' ? 'Aarav Mishra' : 'Your full name'}
              required
            />
          </label>
          <label className="mb-4 block text-sm font-medium">
            Email
            <input
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="mb-4 block text-sm font-medium">
            WhatsApp / phone
            <input
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
              name="phone"
              type="tel"
              placeholder="+91"
              required={audience === 'clinic'}
            />
          </label>

          {audience === 'vaidya' && (
            <label className="mb-4 block text-sm font-medium">
              Your practice
              <select
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] focus:border-emerald-400 focus:outline-none"
                name="practice"
                required
                defaultValue=""
              >
                <option value="" disabled>Choose one</option>
                <option>Vaidya / Ayurvedic physician</option>
                <option>Family-lineage vaidya</option>
                <option>Panchakarma practitioner</option>
                <option>Ayurvedic wellness consultant</option>
                <option>Other</option>
              </select>
            </label>
          )}
          {audience === 'student' && (
            <>
              <label className="mb-4 block text-sm font-medium">
                College / university
                <input
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
                  name="college"
                  placeholder="Name of your institute"
                  required
                />
              </label>
              <label className="mb-4 block text-sm font-medium">
                Current stage
                <select
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] focus:border-emerald-400 focus:outline-none"
                  name="year"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>Choose one</option>
                  <option>BAMS 1st year</option>
                  <option>BAMS 2nd year</option>
                  <option>BAMS 3rd year</option>
                  <option>BAMS final year</option>
                  <option>Intern</option>
                  <option>MD/MS (Ayurveda) scholar</option>
                  <option>Other</option>
                </select>
              </label>
            </>
          )}
          {audience === 'clinic' && (
            <label className="mb-4 block text-sm font-medium">
              Practitioners at your clinic
              <select
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] focus:border-emerald-400 focus:outline-none"
                name="size"
                required
                defaultValue=""
              >
                <option value="" disabled>Choose one</option>
                <option value="1">Just me</option>
                <option value="3">2–5</option>
                <option value="10">6–15</option>
                <option value="16">16+</option>
              </select>
            </label>
          )}
          <label className="mb-5 block text-sm font-medium">
            City and country
            <input
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#040A07] px-3.5 py-3 text-sm text-[#F4F6F0] placeholder-[#6B8073] focus:border-emerald-400 focus:outline-none"
              name="city"
              placeholder="Lucknow, India"
              required
            />
          </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-emerald-400 px-6 py-4 text-sm font-semibold text-[#04140C] shadow-[0_0_26px_rgba(52,211,153,0.28)] transition-all hover:scale-[1.01] hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Submitting…' : content.action}
          </button>
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 min-h-6 text-center text-sm ${error ? 'text-rose-300' : 'text-emerald-200'}`}
          >
            {message}
          </p>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-[#6B8073]">
          We use your details only to contact you about AYOUM. We never share them.
        </p>
      </div>
    </section>
  );
}

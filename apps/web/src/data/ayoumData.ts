export interface EcosystemRoot {
  id: string;
  rootLabel: string;
  title: string;
  items?: string[];
  subtitle?: string;
  inclusionsLabel?: string;
  inclusions?: string[];
  taglines?: string[];
  closingNote?: string;
  accent: string;
}

export interface GlobalVisionPhase {
  phase: string;
  title: string;
}

export const HERO_CONTENT = {
  headlineLine1: 'ONE ECOSYSTEM.',
  headlineLine2: 'ONE REVOLUTION.',
  tagline: 'Reimagining Wellness Through Ayurveda, AI and Human Connection.',
  subheadline:
    "Building the world's largest Ayurveda and holistic wellness ecosystem by connecting patients, Vaidyas, clinics, communities, AI, and preventive healthcare on a single platform.",
  ctas: [
    { id: 'waitlist' as const, label: 'Join Waitlist' },
    { id: 'vaidya' as const, label: 'Register as Vaidya' },
    { id: 'clinic' as const, label: 'Partner Your Clinic' },
  ],
};

export const PROBLEM_SECTION = {
  eyebrow: 'The Problem',
  contrastLine1: 'Modern healthcare focuses on disease after it appears.',
  contrastLine2: 'Ayurveda focuses on preventing disease before it begins.',
  bridgeLine: 'Yet Ayurveda remains fragmented:',
  points: [
    'Millions cannot find genuine Vaidyas.',
    'Rural populations lack access.',
    'Clinics struggle with technology.',
    'Health data remains disconnected.',
    'Preventive wellness is not personalized.',
  ],
  closingLine: 'Ayoum changes that.',
};

export const ROOTS_SECTION = {
  eyebrow: 'The Roots of the Ecosystem',
  roots: [
    {
      id: 'root-1',
      rootLabel: 'Root 1',
      title: 'AI Wellness Intelligence',
      items: [
        'AI Health Report Interpretation',
        'Wellness trend tracking',
        'Personalized health insights',
        'Preventive lifestyle recommendations',
      ],
      accent: '#34D399',
    },
    {
      id: 'root-2',
      rootLabel: 'Root 2',
      title: 'Verified Vaidya Network',
      items: [
        'Discover trusted experts',
        'Teleconsultation',
        'Clinic discovery',
        'Authentic Ayurvedic guidance',
      ],
      accent: '#F5D061',
    },
    {
      id: 'root-3',
      rootLabel: 'Root 3',
      title: 'Disease-Specific Wellness Programs',
      subtitle: 'Users can join guided programs such as:',
      items: [
        'Diabetes Wellness Program',
        'Thyroid Balance Program',
        "Women's Wellness Program",
        'Stress & Anxiety Program',
        'Weight Management Program',
        'Digestive Health Program',
        'Garbh Sanskar Program',
        'Joint Health Program',
      ],
      inclusionsLabel: 'Each program includes:',
      inclusions: [
        'Daily tasks',
        'Lifestyle tracking',
        'Educational content',
        'Community support',
        'Progress monitoring',
        'Plant Point rewards',
      ],
      accent: '#6EE7B7',
    },
    {
      id: 'root-4',
      rootLabel: 'Root 4',
      title: 'WhatsApp Wellness Network',
      taglines: [
        "India's first Ayurveda-focused WhatsApp wellness ecosystem.",
        'Designed for rural and non-tech users.',
      ],
      inclusionsLabel: 'Features:',
      items: [
        'Ask health questions',
        'Access wellness guidance',
        'Receive daily health tips',
        'Program reminders',
        'Local language support',
        'Connect with Vaidyas',
      ],
      closingNote: 'No app required. Just WhatsApp.',
      accent: '#10B981',
    },
  ] satisfies EcosystemRoot[],
};

export const CLINICOS_SECTION = {
  eyebrow: 'B2B Clinic Operating System',
  headline: 'The Digital Backbone of Modern Ayurveda Clinics',
  productName: 'Ayoum ClinicOS',
  subheadline: 'Complete CRM and Practice Management Solution.',
  featuresLabel: 'Features:',
  features: [
    'Patient Management',
    'Appointment Scheduling',
    'Teleconsultation',
    'Electronic Records',
    'Follow-up Automation',
    'WhatsApp Communication',
    'Inventory Management',
    'Medicine Tracking',
    'Billing & Payments',
    'Analytics Dashboard',
    'Staff Management',
    'Marketing Automation',
  ],
  closingLine: 'Helping clinics grow while focusing on patient care.',
};

export const AYURCOACH_SECTION = {
  eyebrow: 'AI AyurCoach',
  headline: 'Your Personal Wellness Companion.',
  availability: 'Available 24/7.',
  capabilitiesLabel: 'Capabilities:',
  capabilities: [
    'Daily wellness coaching',
    'Dinacharya guidance',
    'Ritucharya recommendations',
    'Habit building',
    'Dosha-based insights',
    'Lifestyle optimization',
    'Wellness reminders',
  ],
};

export const PLANT_POINT_SECTION = {
  eyebrow: 'Plant Point Economy',
  headline: 'Transform health into growth.',
  earnLabel: 'Users earn Plant Points for:',
  activities: [
    'Daily routines',
    'Program completion',
    'Learning activities',
    'Community participation',
    'Wellness milestones',
  ],
  closingLine: 'Plants become a symbol of wellness, consistency and trust.',
};

export const NETWORK_EFFECT_SECTION = {
  eyebrow: 'The Network Effect',
  steps: [
    'Patients join programs.',
    'Programs connect patients to Vaidyas.',
    'Vaidyas connect to clinics.',
    'Clinics connect to technology.',
    'Technology generates insights.',
    'Insights improve wellness outcomes.',
  ],
  closingLine: 'Every new participant strengthens the ecosystem.',
};

export const GLOBAL_VISION_SECTION = {
  eyebrow: 'Global Vision',
  headline: 'From Ayurveda to Global Wellness.',
  phases: [
    { phase: 'Phase 1', title: "India's Largest Verified Ayurveda Network" },
    { phase: 'Phase 2', title: 'AI Wellness Intelligence Platform' },
    { phase: 'Phase 3', title: 'WhatsApp Wellness Infrastructure for Rural India' },
    { phase: 'Phase 4', title: 'Global Wellness Community' },
    { phase: 'Phase 5', title: 'Ayoum Wearables and Ojas Score' },
    { phase: 'Phase 6', title: "The World's Largest Preventive Wellness Ecosystem" },
  ] satisfies GlobalVisionPhase[],
};

export const FINAL_REVEAL_SECTION = {
  banyanNarrative1: 'The giant Banyan Tree now covers the entire screen.',
  banyanNarrative2: 'Its roots connect millions of people across the globe.',
  headline1: 'One Ecosystem.',
  headline2: 'One Revolution.',
  subheadline: 'Making Ancient Wisdom Accessible to Every Human Being.',
  brand: 'AYOUM',
  tagline: 'Where Ayurveda Meets the Future.',
  closingFooterLine: 'AYOUM - The Operating System for Global Preventive Wellness.',
};

import type { AyurCoachPreviewResponse, AyurCoachQueryInput, Dosha } from '@ayoum/shared';

const DOSHA_PROTOCOLS: Record<Dosha, Omit<AyurCoachPreviewResponse, 'doshaFocus'>> = {
  Vata: {
    summary:
      'Grounding, warmth, and rhythmic consistency calm elevated Vata and restore nervous-system Ojas.',
    dinacharyaTips: [
      '6:30 AM — Warm sesame-oil Abhyanga before a gentle steam or warm shower',
      '12:30 PM — Warm, ghee-nourished lunch with cumin, ginger, and cooked root vegetables',
      '9:45 PM — Nutmeg-spiced warm almond milk & 8 minutes of Nadi Shodhana breathwork',
    ],
    ritucharyaNote: 'Favor warm, unctuous foods and avoid dry, raw, cold meals after sunset.',
    plantPointsPotential: 85,
  },
  Pitta: {
    summary:
      'Cooling botanicals, mindful pauses, and midday digestive alignment pacify sharp Pitta heat.',
    dinacharyaTips: [
      '6:00 AM — Cooling rosewater eye rinse & 10 minutes of Sheetali pranayama',
      '1:00 PM — Balanced meal with coriander, fennel, coconut, and bitter leafy greens',
      '10:00 PM — Sandalwood temple calm-down and screen-free wind-down before midnight',
    ],
    ritucharyaNote: 'Minimize excess spice, caffeine, and intense midday sun exposure.',
    plantPointsPotential: 90,
  },
  Kapha: {
    summary:
      'Invigorating morning movement, light spiced nutrition, and stimulating warmth awaken Kapha vitality.',
    dinacharyaTips: [
      '5:45 AM — Brisk sun salutations & dry Garshana brushing prior to warm shower',
      '12:00 PM — Light warm millet bowl with trikatu (ginger, black pepper, long pepper)',
      '6:30 PM — Early light soup dinner followed by a 15-minute evening walk',
    ],
    ritucharyaNote: 'Avoid daytime naps and heavy, sweet, dairy-rich foods in the evening.',
    plantPointsPotential: 95,
  },
  Tridoshic: {
    summary:
      'Harmonized seasonal rhythm aligns Agni (digestive fire) with circadian rest for preventive longevity.',
    dinacharyaTips: [
      '6:15 AM — Tongue scraping, warm copper-vessel water, and 10 minutes of mindful breath',
      '12:30 PM — Six-taste (Shadrasa) freshly cooked lunch at peak digestive fire',
      '10:00 PM — Digital sunset & gratitude reflection to build restorative Ojas',
    ],
    ritucharyaNote: 'Adjust meal warmth and hydration gently as seasonal transitions occur.',
    plantPointsPotential: 100,
  },
  Unknown: {
    summary:
      'Starting with foundational Dinacharya stabilizes circadian rhythms while AYOUM learns your Prakriti.',
    dinacharyaTips: [
      'Wake near sunrise, drink 250ml warm water, and practice 5 minutes of slow nasal breathing',
      'Anchor your largest meal between 12:00 PM and 1:30 PM when Agni is strongest',
      'Log evening energy and digestion to unlock personalized Dosha intelligence',
    ],
    ritucharyaNote: 'Complete a 3-minute Prakriti check-in with a verified Vaidya to refine guidance.',
    plantPointsPotential: 75,
  },
};

export function generateAyurCoachPreview(input: AyurCoachQueryInput): AyurCoachPreviewResponse {
  const lower = input.prompt.toLowerCase();
  let inferredDosha: Dosha = input.dosha;

  if (inferredDosha === 'Unknown') {
    if (lower.includes('anxi') || lower.includes('sleep') || lower.includes('dry') || lower.includes('stress')) {
      inferredDosha = 'Vata';
    } else if (lower.includes('acid') || lower.includes('skin') || lower.includes('heat') || lower.includes('burn')) {
      inferredDosha = 'Pitta';
    } else if (lower.includes('weight') || lower.includes('sluggish') || lower.includes('thyroid') || lower.includes('fatigue')) {
      inferredDosha = 'Kapha';
    } else {
      inferredDosha = 'Tridoshic';
    }
  }

  const protocol = DOSHA_PROTOCOLS[inferredDosha];
  return {
    doshaFocus: inferredDosha,
    ...protocol,
  };
}


import { AppSettings, TransformationResult } from '../types';
import { POLITENESS_PATTERNS, SIMPLIFICATION_PATTERNS, OPENERS, ENDINGS, CHALLENGES, ULTRA_OPENERS, ULTRA_ENDINGS } from '../constants';

const getRandomElement = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

export const transformText = (text: string, settings: AppSettings): TransformationResult => {
  let processed = text;

  // 1. Remove Politeness
  POLITENESS_PATTERNS.forEach(pattern => {
    processed = processed.replace(pattern, '');
  });

  // 2. Simplify phrases
  SIMPLIFICATION_PATTERNS.forEach(rule => {
    processed = processed.replace(rule.find, rule.replace);
  });

  // 3. Clean up spaces
  processed = processed.replace(/\s+/g, ' ').trim();

  // Don't process further if empty
  if (!processed) {
    return {
      original: text,
      transformed: '',
      stats: { originalChars: 0, originalWords: 0, finalChars: 0, reductionPercentage: 0, estimatedTokens: 0 }
    };
  }

  const isUltra = settings.intensity === 'Ultra';

  // 4. Add Opener
  if (settings.addOpener) {
    const openerSource = isUltra ? ULTRA_OPENERS : OPENERS;
    const opener = getRandomElement(openerSource);
    processed = `${opener} ${processed}`;
  }

  // 5. Add Challenge (Rare/Conditional)
  if (settings.includeChallenges && Math.random() > 0.7) {
    const challenge = getRandomElement(CHALLENGES);
    processed = `${challenge} ${processed}`;
  }

  // 6. Add Ending
  if (settings.addEnding) {
    const endingSource = isUltra ? ULTRA_ENDINGS : ENDINGS;
    const ending = getRandomElement(endingSource);
    // Ensure punctuation
    if (!processed.endsWith('.') && !processed.endsWith('?') && !processed.endsWith('!')) {
      processed += '.';
    }
    processed = `${processed} ${ending}`;
  }

  // Stats Calculation
  const originalChars = text.length;
  const originalWords = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  const finalChars = processed.length;
  const reductionPercentage = originalChars > 0 ? Math.round(((originalChars - finalChars) / originalChars) * 100) : 0;
  
  // Rough token estimation (4 chars per token avg)
  const estimatedTokens = Math.ceil(finalChars / 4);

  return {
    original: text,
    transformed: processed,
    stats: {
      originalChars,
      originalWords,
      finalChars,
      reductionPercentage,
      estimatedTokens
    }
  };
};

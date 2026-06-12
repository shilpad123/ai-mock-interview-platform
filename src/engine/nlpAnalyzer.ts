export interface ToneAnalysis {
  confidence: number;
  clarity: number;
  professionalism: number;
  enthusiasm: number;
  nervousness: number;
  dominantTone: string;
  toneBreakdown: { tone: string; score: number }[];
}

export interface KeywordAnalysis {
  matched: string[];
  missing: string[];
  additional: string[];
  matchPercentage: number;
}

export interface ResponseAnalysis {
  overallScore: number;
  toneAnalysis: ToneAnalysis;
  keywordAnalysis: KeywordAnalysis;
  structureScore: number;
  lengthScore: number;
  specificityScore: number;
  feedback: string[];
  strengths: string[];
  improvements: string[];
  wordCount: number;
  sentenceCount: number;
  avgWordsPerSentence: number;
  fillerWordCount: number;
  fillerWords: string[];
  speakingPace: string;
}

const FILLER_WORDS = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'literally', 'so', 'right', 'okay', 'well', 'I mean', 'kind of', 'sort of', 'just'];

const PROFESSIONAL_WORDS = ['implemented', 'achieved', 'delivered', 'managed', 'led', 'developed', 'designed', 'optimized', 'collaborated', 'initiated', 'streamlined', 'enhanced', 'resolved', 'analyzed', 'coordinated', 'established', 'improved', 'increased', 'reduced', 'strategized', 'mentored', 'facilitated'];

const CONFIDENCE_INDICATORS = ['I believe', 'I am confident', 'I successfully', 'I achieved', 'I led', 'I delivered', 'my experience', 'I have proven', 'I demonstrated', 'certainly', 'absolutely', 'definitely'];

const WEAK_PHRASES = ['I think', 'maybe', 'perhaps', 'I guess', 'not sure', 'I hope', 'probably', 'might', 'could be', 'I don\'t know'];

const STAR_INDICATORS = {
  situation: ['situation', 'context', 'background', 'when', 'at my previous', 'in my role', 'there was', 'one time', 'during'],
  task: ['task', 'responsible', 'goal', 'objective', 'needed to', 'had to', 'was asked', 'challenge was', 'assignment'],
  action: ['I did', 'I took', 'I implemented', 'I decided', 'I created', 'I built', 'I led', 'I managed', 'action', 'approach', 'strategy'],
  result: ['result', 'outcome', 'achieved', 'improved', 'increased', 'reduced', 'success', 'led to', 'ultimately', 'consequently', 'as a result'],
};

function countOccurrences(text: string, words: string[]): { count: number; found: string[] } {
  const lower = text.toLowerCase();
  let count = 0;
  const found: string[] = [];
  for (const word of words) {
    const regex = new RegExp(`\\b${word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    const matches = lower.match(regex);
    if (matches) {
      count += matches.length;
      found.push(word);
    }
  }
  return { count, found };
}

function analyzeTone(text: string): ToneAnalysis {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);

  // Confidence analysis
  const confidenceMatches = countOccurrences(text, CONFIDENCE_INDICATORS);
  const weakMatches = countOccurrences(text, WEAK_PHRASES);
  const confidenceRaw = Math.min(100, (confidenceMatches.count * 15) + 40 - (weakMatches.count * 10));
  const confidence = Math.max(20, Math.min(100, confidenceRaw + (words.length > 30 ? 10 : 0)));

  // Clarity - based on sentence structure and word usage
  const avgWordsPerSentence = sentences.length > 0 ? words.length / sentences.length : 0;
  const clarityBase = avgWordsPerSentence > 5 && avgWordsPerSentence < 25 ? 75 : 50;
  const { count: fillerCount } = countOccurrences(text, FILLER_WORDS);
  const clarity = Math.max(20, Math.min(100, clarityBase + (words.length > 20 ? 10 : -10) - (fillerCount * 5)));

  // Professionalism
  const professionalMatches = countOccurrences(text, PROFESSIONAL_WORDS);
  const professionalism = Math.max(20, Math.min(100, 40 + (professionalMatches.count * 8) + (words.length > 40 ? 10 : 0)));

  // Enthusiasm
  const exclamations = (text.match(/!/g) || []).length;
  const positiveWords = countOccurrences(text, ['excited', 'passionate', 'love', 'enjoy', 'thrilled', 'eager', 'motivated', 'inspired', 'great', 'amazing', 'wonderful', 'fantastic']);
  const enthusiasm = Math.max(20, Math.min(100, 40 + (positiveWords.count * 10) + (exclamations * 5)));

  // Nervousness (inverse)
  const nervousness = Math.max(10, Math.min(80, 30 + (fillerCount * 8) + (weakMatches.count * 6) - (confidenceMatches.count * 5)));

  const toneBreakdown = [
    { tone: 'Confident', score: confidence },
    { tone: 'Clear', score: clarity },
    { tone: 'Professional', score: professionalism },
    { tone: 'Enthusiastic', score: enthusiasm },
  ].sort((a, b) => b.score - a.score);

  const dominantTone = toneBreakdown[0].tone;

  return {
    confidence,
    clarity,
    professionalism,
    enthusiasm,
    nervousness,
    dominantTone,
    toneBreakdown,
  };
}

function analyzeKeywords(text: string, expectedKeywords: string[]): KeywordAnalysis {
  const lower = text.toLowerCase();
  const matched: string[] = [];
  const missing: string[] = [];

  for (const keyword of expectedKeywords) {
    const keywordLower = keyword.toLowerCase();
    if (lower.includes(keywordLower) || lower.includes(keywordLower.replace(/[-/]/g, ' '))) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  }

  // Find additional strong words used
  const additional = PROFESSIONAL_WORDS.filter(
    w => lower.includes(w.toLowerCase()) && !expectedKeywords.map(k => k.toLowerCase()).includes(w.toLowerCase())
  );

  const matchPercentage = expectedKeywords.length > 0
    ? Math.round((matched.length / expectedKeywords.length) * 100)
    : 0;

  return { matched, missing, additional, matchPercentage };
}

function analyzeStructure(text: string): number {
  const lower = text.toLowerCase();
  let score = 40;

  // Check for STAR method usage
  let starComponents = 0;
  for (const [, indicators] of Object.entries(STAR_INDICATORS)) {
    if (indicators.some(ind => lower.includes(ind))) {
      starComponents++;
    }
  }
  score += starComponents * 10;

  // Check for concrete examples
  const hasNumbers = /\d+/.test(text);
  if (hasNumbers) score += 8;

  // Check for transitions
  const transitions = ['first', 'then', 'next', 'finally', 'additionally', 'moreover', 'however', 'as a result', 'consequently'];
  const transitionCount = transitions.filter(t => lower.includes(t)).length;
  score += transitionCount * 3;

  return Math.min(100, score);
}

export function analyzeResponse(
  text: string,
  expectedKeywords: string[],
  timeTakenSeconds: number,
  _timeLimitSeconds: number
): ResponseAnalysis {
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const wordCount = words.length;
  const sentenceCount = sentences.length;
  const avgWordsPerSentence = sentenceCount > 0 ? Math.round(wordCount / sentenceCount) : 0;

  // Filler words
  const fillerAnalysis = countOccurrences(text, FILLER_WORDS);

  // Tone
  const toneAnalysis = analyzeTone(text);

  // Keywords
  const keywordAnalysis = analyzeKeywords(text, expectedKeywords);

  // Structure
  const structureScore = analyzeStructure(text);

  // Length score
  let lengthScore = 50;
  if (wordCount >= 50 && wordCount <= 200) lengthScore = 90;
  else if (wordCount >= 30 && wordCount <= 300) lengthScore = 75;
  else if (wordCount >= 20) lengthScore = 60;
  else if (wordCount >= 10) lengthScore = 40;
  else lengthScore = 20;

  // Specificity
  const hasNumbers = /\d+%?/.test(text);
  const hasSpecificExamples = /for example|for instance|such as|specifically|in particular/i.test(text);
  const specificityScore = Math.min(100, 40 + (hasNumbers ? 20 : 0) + (hasSpecificExamples ? 15 : 0) + (keywordAnalysis.matched.length * 5));

  // Speaking pace
  const wordsPerMinute = timeTakenSeconds > 0 ? (wordCount / timeTakenSeconds) * 60 : 0;
  let speakingPace = 'Moderate';
  if (wordsPerMinute > 180) speakingPace = 'Fast';
  else if (wordsPerMinute < 100) speakingPace = 'Slow';

  // Overall score calculation
  const overallScore = Math.round(
    toneAnalysis.confidence * 0.15 +
    toneAnalysis.clarity * 0.10 +
    toneAnalysis.professionalism * 0.15 +
    keywordAnalysis.matchPercentage * 0.25 +
    structureScore * 0.15 +
    lengthScore * 0.10 +
    specificityScore * 0.10
  );

  // Generate feedback
  const feedback: string[] = [];
  const strengths: string[] = [];
  const improvements: string[] = [];

  // Strengths
  if (toneAnalysis.confidence >= 70) strengths.push('You spoke with confidence and conviction');
  if (toneAnalysis.professionalism >= 70) strengths.push('Your language was professional and polished');
  if (keywordAnalysis.matchPercentage >= 60) strengths.push(`You covered ${keywordAnalysis.matched.length} key topics effectively`);
  if (structureScore >= 70) strengths.push('Your response was well-structured');
  if (wordCount >= 50 && wordCount <= 200) strengths.push('Response length was ideal');
  if (fillerAnalysis.count === 0) strengths.push('No filler words detected — great fluency!');
  if (toneAnalysis.enthusiasm >= 70) strengths.push('You showed genuine enthusiasm');
  if (keywordAnalysis.additional.length > 0) strengths.push(`Used strong action words: ${keywordAnalysis.additional.slice(0, 3).join(', ')}`);
  if (specificityScore >= 70) strengths.push('Good use of specific examples and data');

  // Improvements
  if (toneAnalysis.confidence < 60) improvements.push('Try to sound more confident — avoid phrases like "I think" or "maybe"');
  if (toneAnalysis.clarity < 60) improvements.push('Work on clarity — keep sentences concise and focused');
  if (keywordAnalysis.matchPercentage < 50) {
    improvements.push(`Try to address these key topics: ${keywordAnalysis.missing.slice(0, 4).join(', ')}`);
  }
  if (structureScore < 60) improvements.push('Use the STAR method (Situation, Task, Action, Result) to structure your answer');
  if (wordCount < 30) improvements.push('Your response was too brief — aim for 50-200 words');
  if (wordCount > 250) improvements.push('Your response was quite lengthy — try to be more concise');
  if (fillerAnalysis.count > 3) improvements.push(`Reduce filler words (${fillerAnalysis.found.slice(0, 3).join(', ')})`);
  if (toneAnalysis.nervousness > 50) improvements.push('Practice to reduce signs of nervousness in your speech');
  if (!hasNumbers) improvements.push('Include specific numbers or metrics to quantify your impact');

  // General feedback
  if (overallScore >= 80) {
    feedback.push('Excellent response! You demonstrated strong communication skills.');
  } else if (overallScore >= 60) {
    feedback.push('Good response with room for improvement. Focus on the areas highlighted below.');
  } else if (overallScore >= 40) {
    feedback.push('Decent attempt, but there are several areas to work on. Practice will help significantly.');
  } else {
    feedback.push('This response needs significant improvement. Review the tips and try again.');
  }

  if (strengths.length === 0) strengths.push('You completed the question — keep practicing!');
  if (improvements.length === 0) improvements.push('Keep up the great work!');

  return {
    overallScore: Math.max(10, Math.min(100, overallScore)),
    toneAnalysis,
    keywordAnalysis,
    structureScore,
    lengthScore,
    specificityScore,
    feedback,
    strengths,
    improvements,
    wordCount,
    sentenceCount,
    avgWordsPerSentence,
    fillerWordCount: fillerAnalysis.count,
    fillerWords: fillerAnalysis.found,
    speakingPace,
  };
}

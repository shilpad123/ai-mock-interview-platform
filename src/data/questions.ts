export interface InterviewQuestion {
  id: number;
  category: string;
  question: string;
  keywords: string[];
  followUp: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeLimit: number; // seconds
  tips: string[];
}

export const interviewCategories = [
  {
    id: 'behavioral',
    name: 'Behavioral',
    icon: '🧠',
    description: 'Leadership, teamwork, conflict resolution',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'technical',
    name: 'Technical',
    icon: '💻',
    description: 'Coding, system design, architecture',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'situational',
    name: 'Situational',
    icon: '🎯',
    description: 'Problem-solving, decision-making',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'general',
    name: 'General',
    icon: '💼',
    description: 'About you, goals, motivation',
    color: 'from-green-500 to-emerald-500',
  },
];

export const questions: InterviewQuestion[] = [
  // Behavioral
  {
    id: 1,
    category: 'behavioral',
    question: 'Tell me about a time when you had to lead a team through a challenging project. What was the outcome?',
    keywords: ['leadership', 'team', 'challenge', 'outcome', 'result', 'managed', 'delegated', 'communication', 'strategy', 'goal', 'success', 'coordinated', 'motivated'],
    followUp: 'What would you do differently if you faced the same situation again?',
    difficulty: 'Medium',
    timeLimit: 120,
    tips: ['Use the STAR method', 'Be specific about your role', 'Quantify results when possible'],
  },
  {
    id: 2,
    category: 'behavioral',
    question: 'Describe a situation where you had a conflict with a coworker. How did you resolve it?',
    keywords: ['conflict', 'resolution', 'communication', 'compromise', 'understanding', 'perspective', 'listen', 'empathy', 'professional', 'solution', 'discuss', 'feedback'],
    followUp: 'How has this experience influenced how you handle disagreements now?',
    difficulty: 'Medium',
    timeLimit: 120,
    tips: ['Show emotional intelligence', 'Focus on the resolution', 'Demonstrate growth'],
  },
  {
    id: 3,
    category: 'behavioral',
    question: 'Give me an example of a time you failed. What did you learn from it?',
    keywords: ['failure', 'learned', 'growth', 'mistake', 'improve', 'reflection', 'accountability', 'lesson', 'adapt', 'resilience', 'overcome', 'change'],
    followUp: 'How do you approach risk-taking after this experience?',
    difficulty: 'Hard',
    timeLimit: 120,
    tips: ['Be honest and vulnerable', 'Focus on the learning', 'Show how you grew'],
  },
  // Technical
  {
    id: 4,
    category: 'technical',
    question: 'Explain how you would design a scalable web application that handles millions of users.',
    keywords: ['scalable', 'architecture', 'database', 'caching', 'load balancer', 'microservices', 'CDN', 'API', 'performance', 'horizontal scaling', 'cloud', 'optimization', 'redis', 'queue'],
    followUp: 'How would you handle a sudden 10x spike in traffic?',
    difficulty: 'Hard',
    timeLimit: 180,
    tips: ['Discuss architecture layers', 'Mention specific technologies', 'Address bottlenecks'],
  },
  {
    id: 5,
    category: 'technical',
    question: 'What is the difference between SQL and NoSQL databases? When would you use each?',
    keywords: ['SQL', 'NoSQL', 'relational', 'schema', 'flexibility', 'scalability', 'ACID', 'consistency', 'performance', 'structured', 'unstructured', 'MongoDB', 'PostgreSQL', 'use case'],
    followUp: 'Can you describe a project where you had to choose between them?',
    difficulty: 'Easy',
    timeLimit: 120,
    tips: ['Compare strengths and weaknesses', 'Give real-world examples', 'Show practical knowledge'],
  },
  {
    id: 6,
    category: 'technical',
    question: 'How do you ensure code quality in your projects? What practices do you follow?',
    keywords: ['testing', 'code review', 'CI/CD', 'linting', 'documentation', 'refactoring', 'unit test', 'integration', 'best practices', 'clean code', 'automated', 'standards', 'TDD'],
    followUp: 'How do you balance speed of delivery with code quality?',
    difficulty: 'Medium',
    timeLimit: 120,
    tips: ['Mention specific tools', 'Discuss team processes', 'Show commitment to quality'],
  },
  // Situational
  {
    id: 7,
    category: 'situational',
    question: 'If you were given a project with an impossible deadline, how would you handle it?',
    keywords: ['prioritize', 'communicate', 'scope', 'negotiate', 'stakeholder', 'MVP', 'trade-off', 'realistic', 'plan', 'resource', 'deadline', 'manage expectations'],
    followUp: 'How would you communicate this to your manager?',
    difficulty: 'Medium',
    timeLimit: 120,
    tips: ['Show problem-solving skills', 'Demonstrate communication', 'Be practical'],
  },
  {
    id: 8,
    category: 'situational',
    question: 'How would you handle a situation where you disagree with your manager\'s technical decision?',
    keywords: ['respectful', 'data', 'evidence', 'discuss', 'perspective', 'compromise', 'professional', 'alternative', 'constructive', 'feedback', 'support', 'collaborate'],
    followUp: 'What if your manager still disagreed after your input?',
    difficulty: 'Hard',
    timeLimit: 120,
    tips: ['Show respect for authority', 'Use data to support your view', 'Show flexibility'],
  },
  // General
  {
    id: 9,
    category: 'general',
    question: 'Tell me about yourself and what makes you a great fit for this role.',
    keywords: ['experience', 'skills', 'passion', 'background', 'achievement', 'value', 'contribute', 'motivated', 'career', 'growth', 'strength', 'relevant'],
    followUp: 'What excites you most about this opportunity?',
    difficulty: 'Easy',
    timeLimit: 90,
    tips: ['Keep it concise (2-3 minutes)', 'Tailor to the role', 'End with why you\'re excited'],
  },
  {
    id: 10,
    category: 'general',
    question: 'Where do you see yourself in 5 years? How does this position align with your goals?',
    keywords: ['growth', 'career', 'goals', 'develop', 'leadership', 'impact', 'learn', 'advance', 'skill', 'contribute', 'vision', 'progress', 'aspire'],
    followUp: 'What steps are you currently taking toward those goals?',
    difficulty: 'Easy',
    timeLimit: 90,
    tips: ['Be realistic but ambitious', 'Connect to the company', 'Show commitment'],
  },
  {
    id: 11,
    category: 'general',
    question: 'What is your greatest strength, and how have you applied it in a professional setting?',
    keywords: ['strength', 'applied', 'example', 'impact', 'result', 'skill', 'demonstrate', 'value', 'contribution', 'proven', 'consistent', 'effective'],
    followUp: 'How do you continue to develop this strength?',
    difficulty: 'Easy',
    timeLimit: 90,
    tips: ['Be specific with examples', 'Quantify impact', 'Choose a relevant strength'],
  },
  {
    id: 12,
    category: 'behavioral',
    question: 'Tell me about a time when you had to quickly learn a new technology or skill to complete a project.',
    keywords: ['learn', 'adapt', 'quick', 'technology', 'self-taught', 'resource', 'practice', 'apply', 'deadline', 'challenge', 'curiosity', 'initiative'],
    followUp: 'What learning strategies work best for you?',
    difficulty: 'Medium',
    timeLimit: 120,
    tips: ['Show adaptability', 'Describe your learning process', 'Highlight the result'],
  },
];

export function getQuestionsByCategory(category: string): InterviewQuestion[] {
  return questions.filter(q => q.category === category);
}

export function getRandomQuestions(count: number, category?: string): InterviewQuestion[] {
  const pool = category ? getQuestionsByCategory(category) : questions;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}


export interface Major {
  id: string;
  name: string;
  code: string;
  faculty: string;
  description: string;
  trainingGoals: string;
  curriculum: string[];
  admissionCombinations: { combination: string; quota: number }[];
  admissionScores: { year: number; score: number }[];
  jobOpportunities: string[];
  tuition: string;
  scholarships: string;
  academicAdvisor: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'content_admin' | 'system_admin';
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  isLoading?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}


export enum Emirate {
  GWANDU = 'Gwandu',
  ARGUNGU = 'Argungu',
  YAURI = 'Yauri',
  ZURU = 'Zuru'
}

export interface LGAData {
  id: string;
  name: string;
  emirate: Emirate;
  population: number;
  registeredVoters: number;
  pastSupportLevel: number; // 0-100%
  keyIssues: string[];
  socialSentimentScore: number; // 0-100 (0=Very Negative, 100=Very Positive)
  internetPenetration: number; // 0-100%
  youthPopulationPercentage: number;
  medicalScore: number; // 0-100
}

export interface SentimentDataPoint {
  month: string;
  score: number;
  keyEvent: string;
}

export interface EmotionalDimensions {
  joy: number;
  anger: number;
  fear: number;
  trust: number;
  sadness: number;
}

export interface TopicAnalysis {
  topic: string;
  sentiment: number;
  mentions: number;
}

export interface AdvancedSentimentData {
  emotions: EmotionalDimensions;
  topics: TopicAnalysis[];
}

export interface SocialStrategy {
  id: string;
  title: string;
  type: 'RISK' | 'OPPORTUNITY';
  draftMessage: string;
  channel: string;
  rationale: string;
}

export type ViewState = 'DASHBOARD' | 'ELECTION_ANALYSIS' | 'DEMOGRAPHICS' | 'SOCIAL_INTELLIGENCE' | 'AI_ADVISOR';

export type ThemeType = 'LIGHT' | 'NAVY_CRYSTAL';

export interface User {
  username: string;
  role: 'ADMIN' | 'GOVERNOR';
  displayName: string;
}

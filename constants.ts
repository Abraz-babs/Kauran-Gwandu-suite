import { LGAData, Emirate } from './types';

// Mock data: Social Sentiment reflects current online discourse (Facebook/TikTok/X).
// Internet penetration is higher in urban centers (Birnin Kebbi, Argungu, Zuru town).

export const KEBBI_LGAS: LGAData[] = [
  // Gwandu Emirate
  { id: '1', name: 'Birnin Kebbi', emirate: Emirate.GWANDU, population: 480000, registeredVoters: 210000, pastSupportLevel: 62, keyIssues: ['Urban Renewal', 'Drainage Systems', 'Youth Employment'], socialSentimentScore: 78, internetPenetration: 85, youthPopulationPercentage: 60, medicalScore: 85 }, // APC: 52k, PDP: 32k
  { id: '2', name: 'Kalgo', emirate: Emirate.GWANDU, population: 115000, registeredVoters: 55000, pastSupportLevel: 53, keyIssues: ['Healthcare Access', 'Clean Water'], socialSentimentScore: 60, internetPenetration: 45, youthPopulationPercentage: 55, medicalScore: 60 }, // APC: 19k, PDP: 17k
  { id: '3', name: 'Bunza', emirate: Emirate.GWANDU, population: 158000, registeredVoters: 65000, pastSupportLevel: 42, keyIssues: ['Flood Control', 'Fertilizer Distribution'], socialSentimentScore: 50, internetPenetration: 40, youthPopulationPercentage: 58, medicalScore: 55 }, // APC: 11k, PDP: 16k (Lost)
  { id: '4', name: 'Gwandu', emirate: Emirate.GWANDU, population: 190000, registeredVoters: 78000, pastSupportLevel: 65, keyIssues: ['Traditional Institution Support', 'Rural Roads'], socialSentimentScore: 72, internetPenetration: 35, youthPopulationPercentage: 52, medicalScore: 65 }, // Est. APC Win
  { id: '5', name: 'Suru', emirate: Emirate.GWANDU, population: 175000, registeredVoters: 72000, pastSupportLevel: 52, keyIssues: ['Rice Pricing', 'Flood Relief'], socialSentimentScore: 55, internetPenetration: 30, youthPopulationPercentage: 57, medicalScore: 40 }, // APC: 19k, PDP: 17k
  { id: '6', name: 'Maiyama', emirate: Emirate.GWANDU, population: 195000, registeredVoters: 80000, pastSupportLevel: 53, keyIssues: ['Rural Electrification', 'Health Centers'], socialSentimentScore: 58, internetPenetration: 32, youthPopulationPercentage: 56, medicalScore: 45 }, // APC: 17k, PDP: 15k
  { id: '7', name: 'Jega', emirate: Emirate.GWANDU, population: 260000, registeredVoters: 120000, pastSupportLevel: 55, keyIssues: ['Market Modernization', 'Tax Harmonization'], socialSentimentScore: 65, internetPenetration: 70, youthPopulationPercentage: 62, medicalScore: 60 }, // APC: 23k, PDP: 19k
  { id: '8', name: 'Aliero', emirate: Emirate.GWANDU, population: 125000, registeredVoters: 55000, pastSupportLevel: 41, keyIssues: ['Onion Processing', 'Storage Facilities'], socialSentimentScore: 45, internetPenetration: 50, youthPopulationPercentage: 54, medicalScore: 70 }, // APC: 11k, PDP: 15k (Lost)
  { id: '9', name: 'Koko/Besse', emirate: Emirate.GWANDU, population: 190000, registeredVoters: 80000, pastSupportLevel: 55, keyIssues: ['Koko-Zuru Road', 'Youth Grants'], socialSentimentScore: 68, internetPenetration: 38, youthPopulationPercentage: 59, medicalScore: 45 }, // APC: 13k, PDP: 10k
  { id: '10', name: 'Bagudo', emirate: Emirate.GWANDU, population: 230000, registeredVoters: 95000, pastSupportLevel: 59, keyIssues: ['Border Security', 'Trans-border Trade'], socialSentimentScore: 60, internetPenetration: 35, youthPopulationPercentage: 55, medicalScore: 35 }, // APC: 24k, PDP: 16k
  
  // Argungu Emirate
  { id: '11', name: 'Argungu', emirate: Emirate.ARGUNGU, population: 290000, registeredVoters: 125000, pastSupportLevel: 45, keyIssues: ['Fishing Festival Revival', 'Tourism Infrastructure'], socialSentimentScore: 65, internetPenetration: 65, youthPopulationPercentage: 58, medicalScore: 75 }, // APC: 23k, PDP: 29k (Lost)
  { id: '12', name: 'Augie', emirate: Emirate.ARGUNGU, population: 150000, registeredVoters: 60000, pastSupportLevel: 52, keyIssues: ['School Rehabilitation', 'Water Scarcity'], socialSentimentScore: 55, internetPenetration: 30, youthPopulationPercentage: 56, medicalScore: 40 }, // APC: 17k, PDP: 15k
  { id: '13', name: 'Arewa', emirate: Emirate.ARGUNGU, population: 165000, registeredVoters: 68000, pastSupportLevel: 60, keyIssues: ['Border Market Access', 'Security'], socialSentimentScore: 58, internetPenetration: 28, youthPopulationPercentage: 53, medicalScore: 30 }, // Est. APC Win
  { id: '14', name: 'Dandi', emirate: Emirate.ARGUNGU, population: 160000, registeredVoters: 66000, pastSupportLevel: 58, keyIssues: ['Cross-border Cooperation', 'Agro-allied Industries'], socialSentimentScore: 56, internetPenetration: 25, youthPopulationPercentage: 55, medicalScore: 35 }, // Est. APC Win

  // Yauri Emirate
  { id: '15', name: 'Yauri', emirate: Emirate.YAURI, population: 180000, registeredVoters: 75000, pastSupportLevel: 51, keyIssues: ['Naval Base Construction', 'Maritime Security'], socialSentimentScore: 75, internetPenetration: 60, youthPopulationPercentage: 57, medicalScore: 65 }, // APC: 15k, PDP: 14k
  { id: '16', name: 'Shanga', emirate: Emirate.YAURI, population: 150000, registeredVoters: 62000, pastSupportLevel: 55, keyIssues: ['River Transport Safety', 'Fisheries'], socialSentimentScore: 60, internetPenetration: 25, youthPopulationPercentage: 56, medicalScore: 40 }, // Est. APC Win
  { id: '17', name: 'Ngaski', emirate: Emirate.YAURI, population: 140000, registeredVoters: 58000, pastSupportLevel: 53, keyIssues: ['HYPPADEC Interventions', 'Road Networks'], socialSentimentScore: 58, internetPenetration: 30, youthPopulationPercentage: 54, medicalScore: 35 }, // Est. APC Win

  // Zuru Emirate
  { id: '18', name: 'Zuru', emirate: Emirate.ZURU, population: 220000, registeredVoters: 90000, pastSupportLevel: 52, keyIssues: ['Zuru-Koko Road', 'Banditry Response'], socialSentimentScore: 45, internetPenetration: 75, youthPopulationPercentage: 60, medicalScore: 45 }, // APC: 15k, PDP: 14k
  { id: '19', name: 'Danko/Wasagu', emirate: Emirate.ZURU, population: 240000, registeredVoters: 98000, pastSupportLevel: 65, keyIssues: ['Military Presence', 'Displaced Persons Support'], socialSentimentScore: 50, internetPenetration: 40, youthPopulationPercentage: 58, medicalScore: 25 }, // APC: 24k Win
  { id: '20', name: 'Fakai', emirate: Emirate.ZURU, population: 130000, registeredVoters: 55000, pastSupportLevel: 53, keyIssues: ['Security Logistics', 'Clean Water'], socialSentimentScore: 48, internetPenetration: 35, youthPopulationPercentage: 55, medicalScore: 30 }, // APC: 11k, PDP: 9k
  { id: '21', name: 'Sakaba', emirate: Emirate.ZURU, population: 120000, registeredVoters: 50000, pastSupportLevel: 61, keyIssues: ['Vigilante Support', 'Rural Access Roads'], socialSentimentScore: 52, internetPenetration: 30, youthPopulationPercentage: 54, medicalScore: 28 }, // APC: 10k, PDP: 6k
];

export const COLORS = {
  primary: '#059669', // Emerald 600
  secondary: '#0284c7', // Sky 600
  accent: '#f59e0b', // Amber 500
  danger: '#dc2626', // Red 600
  neutral: '#4b5563', // Gray 600
  background: '#f3f4f6'
};

export const MOCK_HISTORY = [
  { year: 2015, support: 55 },
  { year: 2019, support: 62 },
  { year: 2023, support: 58 },
];

export const SOCIAL_PLATFORMS = [
  { name: 'Facebook', share: 65, sentiment: 70, color: '#1877F2' },
  { name: 'TikTok', share: 20, sentiment: 55, color: '#000000' },
  { name: 'X (Twitter)', share: 10, sentiment: 40, color: '#1DA1F2' }, // More critical/activist
  { name: 'Instagram', share: 5, sentiment: 65, color: '#E1306C' }
];

export const HASHTAGS = [
  { tag: '#KauranGwandu2027', volume: '125k', trend: 'up', sentiment: 'positive' },
  { tag: '#KebbiFirst', volume: '85k', trend: 'stable', sentiment: 'positive' },
  { tag: '#SecureZuru', volume: '210k', trend: 'up', sentiment: 'negative' },
  { tag: '#KauraRice', volume: '45k', trend: 'down', sentiment: 'neutral' },
  { tag: '#KebbiFlood', volume: '30k', trend: 'up', sentiment: 'negative' }
];
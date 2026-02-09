import { GoogleGenAI, Type } from "@google/genai";
import { LGAData, SentimentDataPoint, AdvancedSentimentData, SocialStrategy } from "../types";
import { KEBBI_LGAS, HASHTAGS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction to set the persona
const SYSTEM_INSTRUCTION = `You are the Chief Political Strategist and Data Scientist for the Governor of Kebbi State, Dr. Nasir Idris (Kauran Gwandu). 
Your expertise includes Social Media Intelligence (Social Listening), Demographics, and Election Engineering.
You monitor sentiment on Facebook (grassroots), TikTok (youth), and X/Twitter (elites/critics).
Your goal is to provide actionable advice for winning the 2027 election.
Always be professional, concise, and data-driven.`;

export const analyzeLGAStrategy = async (lga: LGAData): Promise<string> => {
  if (!apiKey) return "API Key missing. Please configure the environment.";

  try {
    // 1. Fetch Live Context
    let contextString = "";
    const storedContext = localStorage.getItem('kauran_live_context');
    if (storedContext) {
      const events = JSON.parse(storedContext);
      if (events.length > 0) {
        contextString = "\nRECENT LIVE EVENTS / FIELD REPORTS (Must prioritize this info):\n" +
          events.map((e: any) => `- [${e.category}] ${e.description}`).join('\n');
      }
    }

    const prompt = `
      Analyze the political and social media sentiment in ${lga.name} LGA (${lga.emirate} Emirate).
      
      Data Context:
      - Population: ${lga.population}
      - Historic Support: ${lga.pastSupportLevel}%
      - Online Sentiment Score: ${lga.socialSentimentScore}/100 (Higher is better)
      - Internet Penetration: ${lga.internetPenetration}%
      - Key Issues: ${lga.keyIssues.join(', ')}

      ${contextString}
      
      Task:
      1. Correlate the online sentiment with the physical voting behavior. Does social media noise matter here?
      2. Suggest a digital campaign strategy (e.g., "Use Facebook video ads for farmers" or "Influencer marketing on TikTok").
      3. Recommend a physical intervention to boost sentiment.
      
      Keep it under 250 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }] // Enable Live Internet Access
      }
    });

    return response.text || "Analysis unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate analysis at this time.";
  }
};

export const getGeneralPrediction = async (allLGAs: LGAData[]): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  try {
    const totalVoters = allLGAs.reduce((sum, lga) => sum + lga.registeredVoters, 0);
    const weightedSupport = allLGAs.reduce((sum, lga) => sum + (lga.registeredVoters * lga.pastSupportLevel), 0) / totalVoters;
    const avgSentiment = allLGAs.reduce((sum, lga) => sum + lga.socialSentimentScore, 0) / allLGAs.length;

    const prompt = `
      Statewide Status:
      - Weighted Poll Support: ${weightedSupport.toFixed(1)}%
      - Average Online Sentiment: ${avgSentiment.toFixed(1)}/100
      
      Task:
      Provide a "Social Media vs. Reality" analysis for the 2027 Re-election.
      1. Are we winning the online war but losing the ground war, or vice versa?
      2. Identify the biggest narrative threat (e.g., insecurity in Zuru dominating Twitter).
      3. Provide a unified message to bridge the gap between online critics and offline voters.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }]
      }
    });

    return response.text || "Prediction unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating prediction.";
  }
};

export const fetchSentimentHistory = async (): Promise<SentimentDataPoint[]> => {
  if (!apiKey) {
    console.warn("API Key missing for sentiment history.");
    return [];
  }

  try {
    const prompt = `
      Generate a realistic, estimated 6-month social media sentiment trend for Governor Nasir Idris.
      Consider real-world factors relevant to Kebbi State:
      - Agricultural seasons (Rice harvest impacts sentiment positively).
      - Security incidents in Zuru (impacts sentiment negatively).
      - Infrastructure projects in Birnin Kebbi.
      - Flooding seasons.
      
      Return exactly 6 data points, ending with the current month.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              month: { type: Type.STRING, description: "Abbreviated month name (e.g., Jan, Feb)" },
              score: { type: Type.NUMBER, description: "Sentiment score 0-100" },
              keyEvent: { type: Type.STRING, description: "Short label for the event driving this score" }
            },
            required: ["month", "score", "keyEvent"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SentimentDataPoint[];
    }
    return [];
  } catch (error) {
    console.error("Gemini Error fetching history:", error);
    return [];
  }
};

export const fetchHashtagSentimentTrends = async (): Promise<any[]> => {
  if (!apiKey) return [];

  try {
    const top3Tags = HASHTAGS.slice(0, 3).map(h => h.tag);
    const prompt = `
      Perform a Google Search for the following hashtags related to Kebbi State politics:
      1. ${top3Tags[0]}
      2. ${top3Tags[1]}
      3. ${top3Tags[2]}

      Based on the *search results* (recent news, public posts, discussions), generate a 6-month sentiment trend.
      If specific data is scarce, extrapolate from general political sentiment found in the search.

      Provide a JSON array with 6 data points (one per month). 
      Each object must have "month" (Jan, Feb, etc.) and a sentiment score (0-100) for each of the three hashtags.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              month: { type: Type.STRING },
              [top3Tags[0]]: { type: Type.NUMBER },
              [top3Tags[1]]: { type: Type.NUMBER },
              [top3Tags[2]]: { type: Type.NUMBER },
            },
            required: ["month", top3Tags[0], top3Tags[1], top3Tags[2]]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return [];
  } catch (error) {
    console.error("Error fetching hashtag trends:", error);
    return [];
  }
};

export const fetchAdvancedSentiment = async (): Promise<AdvancedSentimentData> => {
  // Deterministic Fallback Logic (Lexicon-ish simulation based on LGA data)
  const calculateFallback = (): AdvancedSentimentData => {
    const issues = KEBBI_LGAS.flatMap(l => l.keyIssues);
    const securityCount = issues.filter(i => i.toLowerCase().includes('insecurity') || i.toLowerCase().includes('banditry')).length;
    const agriCount = issues.filter(i => i.toLowerCase().includes('farming') || i.toLowerCase().includes('rice') || i.toLowerCase().includes('agriculture')).length;

    const avgScore = KEBBI_LGAS.reduce((a, b) => a + b.socialSentimentScore, 0) / KEBBI_LGAS.length;

    return {
      emotions: {
        joy: Math.min(100, avgScore * 0.8 + (agriCount * 2)),
        trust: Math.min(100, avgScore * 0.9),
        fear: Math.min(100, (securityCount / KEBBI_LGAS.length) * 100 * 2),
        anger: Math.min(100, (100 - avgScore) * 0.7),
        sadness: Math.min(100, (100 - avgScore) * 0.5)
      },
      topics: [
        { topic: "Agriculture & Economy", sentiment: 75, mentions: 4500 },
        { topic: "Security (Zuru Axis)", sentiment: 25, mentions: 8200 },
        { topic: "Infrastructure", sentiment: 65, mentions: 3100 },
        { topic: "Youth Empowerment", sentiment: 55, mentions: 2800 },
        { topic: "Education", sentiment: 60, mentions: 1500 }
      ]
    };
  };

  if (!apiKey) {
    console.warn("API Key missing. Using fallback logic.");
    return calculateFallback();
  }

  try {
    const prompt = `
            Use Google Search to find current discussions, news, and social sentiment regarding "Kebbi State Government", "Governor Nasir Idris", and "Zuru Security".
            
            Based on these *real-world search results*, perform a sentiment analysis.
            Break down the emotional tone (Joy, Anger, Fear, Trust, Sadness).
            Also analyze sentiment by key topics found in the search.
            
            Return JSON with:
            - emotions: object with keys joy, anger, fear, trust, sadness (0-100 values)
            - topics: array of objects { topic, sentiment (0-100), mentions (estimated volume based on search result density) }
        `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            emotions: {
              type: Type.OBJECT,
              properties: {
                joy: { type: Type.NUMBER },
                anger: { type: Type.NUMBER },
                fear: { type: Type.NUMBER },
                trust: { type: Type.NUMBER },
                sadness: { type: Type.NUMBER }
              },
              required: ["joy", "anger", "fear", "trust", "sadness"]
            },
            topics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  sentiment: { type: Type.NUMBER },
                  mentions: { type: Type.NUMBER }
                },
                required: ["topic", "sentiment", "mentions"]
              }
            }
          },
          required: ["emotions", "topics"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AdvancedSentimentData;
    }
    return calculateFallback();
  } catch (error) {
    console.error("Gemini Error fetching advanced sentiment:", error);
    return calculateFallback();
  }
};

export const generateSocialStrategies = async (sentimentData: AdvancedSentimentData): Promise<SocialStrategy[]> => {
  // Fallback if no API key or no data
  if (!apiKey || !sentimentData) {
    return [
      {
        id: '1',
        title: 'Amplify Agricultural Wins',
        type: 'OPPORTUNITY',
        draftMessage: "🌾 Kebbi is leading Nigeria's food security revolution! With our new fertilizer distribution, every farmer is empowered. Let's grow together! #KauranGwandu #Agriculture",
        channel: 'Facebook',
        rationale: 'High Joy score detected in Agriculture topics.'
      },
      {
        id: '2',
        title: 'Address Security Concerns',
        type: 'RISK',
        draftMessage: "We hear the concerns from Zuru. Security remains our top priority. We are working closely with security agencies to restore peace. Your safety matters.",
        channel: 'X (Twitter)',
        rationale: 'High Fear score detected in Zuru/Security topics.'
      }
    ];
  }

  try {
    const prompt = `
            Based on the following sentiment data:
            Emotions: ${JSON.stringify(sentimentData.emotions)}
            Topics: ${JSON.stringify(sentimentData.topics)}

            Generate 2 specific social media communication strategies.
            1. An "OPPORTUNITY" to capitalize on positive sentiment (Joy/Trust).
            2. A "RISK" mitigation strategy for negative sentiment (Anger/Fear).

            Return JSON.
        `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING, description: "Short strategy title" },
              type: { type: Type.STRING, enum: ["OPPORTUNITY", "RISK"] },
              draftMessage: { type: Type.STRING, description: "A ready-to-post social media draft" },
              channel: { type: Type.STRING, description: "Best platform (Facebook, X, TikTok)" },
              rationale: { type: Type.STRING, description: "Why this strategy?" }
            },
            required: ["id", "title", "type", "draftMessage", "channel", "rationale"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SocialStrategy[];
    }
    return [];
  } catch (error) {
    console.error("Gemini Error generating strategies:", error);
    return [];
  }
};
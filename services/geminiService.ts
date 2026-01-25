
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, DeepMatchInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates an AI image based on a prompt.
 * Uses the default gemini-2.5-flash-image model.
 */
export const generateAIImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `High quality profile picture for a matrimonial app. Subject: ${prompt}. Professional lighting, soft bokeh background, high resolution, realistic.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("AI Image Generation Error:", error);
    return null;
  }
};

export const getMatchAnalysis = async (user: UserProfile, candidate: UserProfile): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{
        parts: [{
          text: `Analyze the compatibility between these two people for marriage:
          Person 1: ${user.fullName}, ${user.age}y, ${user.religion}, ${user.profession}. Family: ${user.familyDetails.familyValues} values. Bio: ${user.bio}
          Person 2: ${candidate.fullName}, ${candidate.age}y, ${candidate.religion}, ${candidate.profession}. Family: ${candidate.familyDetails.familyValues} values. Bio: ${candidate.bio}
          Provide a brief, encouraging summary (max 3 sentences) of why they might be a good match.`
        }]
      }],
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text || "Both profiles show great potential for a lasting connection.";
  } catch (error) {
    console.error("Match Analysis Error:", error);
    return "Compatibility analysis currently offline.";
  }
};

/**
 * Advanced Psychographic Compatibility Analysis using Gemini 3 Pro.
 * Analyzes shared values, communication, life trajectories, emotional intelligence, and growth mindset.
 */
export const getDeepCelestialInsight = async (user: UserProfile, candidate: UserProfile): Promise<DeepMatchInsight | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{
        parts: [{
          text: `You are a world-class relationship psychologist and celestial matchmaker. 
          Perform an advanced psychographic compatibility analysis between these two individuals:

          USER PROFILE:
          - Name: ${user.fullName}
          - Age: ${user.age}
          - Profession: ${user.profession}
          - Bio: ${user.bio}
          - Core Values: ${user.familyDetails.familyValues}
          - Communication: ${user.lifestyle.communicationStyle}
          - Life Trajectory: ${user.lifestyle.lifeGoals}
          - Interests: ${user.lifestyle.hobbies.join(', ')}

          CANDIDATE PROFILE:
          - Name: ${candidate.fullName}
          - Age: ${candidate.age}
          - Profession: ${candidate.profession}
          - Bio: ${candidate.bio}
          - Core Values: ${candidate.familyDetails.familyValues}
          - Communication: ${candidate.lifestyle.communicationStyle}
          - Life Trajectory: ${candidate.lifestyle.lifeGoals}
          - Interests: ${candidate.lifestyle.hobbies.join(', ')}

          TASKS:
          1. Calculate quantitative alignment (0-100) for: Shared Values, Communication Sync, Life Goals Alignment, Emotional Intelligence Sync, and Growth Mindset Cohesion.
          2. Generate a "Celestial Narrative": A short, poetic yet analytical projection of their shared future.
          3. Provide detailed reasoning for the top 3 metrics.
          
          OUTPUT MUST BE VALID JSON.`
        }]
      }],
      config: {
        thinkingConfig: { thinkingBudget: 32768 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sharedValuesScore: { type: Type.NUMBER },
            communicationSyncScore: { type: Type.NUMBER },
            lifeGoalsAlignmentScore: { type: Type.NUMBER },
            emotionalIntelligenceScore: { type: Type.NUMBER },
            growthMindsetScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            compatibilityNarrative: { type: Type.STRING },
            reasoning: {
              type: Type.OBJECT,
              properties: {
                values: { type: Type.STRING },
                communication: { type: Type.STRING },
                goals: { type: Type.STRING }
              },
              required: ["values", "communication", "goals"]
            }
          },
          required: [
            "sharedValuesScore", 
            "communicationSyncScore", 
            "lifeGoalsAlignmentScore", 
            "emotionalIntelligenceScore", 
            "growthMindsetScore", 
            "summary", 
            "compatibilityNarrative", 
            "reasoning"
          ]
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as DeepMatchInsight;
  } catch (error) {
    console.error("Deep Celestial Insight Error:", error);
    return null;
  }
};

export const analyzeEngagementMetrics = async (metrics: any): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{
        parts: [{
          text: `Analyze engagement metrics: ${JSON.stringify(metrics)}. Suggest 3 UX improvements to increase user retention.`
        }]
      }],
      config: {
        thinkingConfig: { thinkingBudget: 24576 }
      }
    });
    return response.text || "Engagement analysis ready for review.";
  } catch (error) {
    return "Error analyzing metrics.";
  }
};

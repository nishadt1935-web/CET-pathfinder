
import { GoogleGenAI, Type } from "@google/genai";
import { StudyPlan } from '../types';

export const generatePlan = async (userLevel: string): Promise<StudyPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Create a 2-year study plan for a ${userLevel} student in Class XI PCMB targeting MH Board and MHT-CET 2027. 
  Focus on month-by-month syllabus coverage for Physics, Chemistry, Maths, and Biology. 
  Include daily routines for school days and weekends. 
  Include a list of recommended books.
  Return as a clean JSON object.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          year1: {
            type: Type.OBJECT,
            properties: {
              goal: { type: Type.STRING },
              months: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    month: { type: Type.STRING },
                    subjects: { type: Type.OBJECT, properties: { Physics: { type: Type.STRING }, Chemistry: { type: Type.STRING }, Maths: { type: Type.STRING }, Biology: { type: Type.STRING } } },
                    focus: { type: Type.STRING }
                  }
                }
              }
            }
          },
          year2: {
            type: Type.OBJECT,
            properties: {
              goal: { type: Type.STRING },
              months: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    month: { type: Type.STRING },
                    subjects: { type: Type.OBJECT, properties: { Physics: { type: Type.STRING }, Chemistry: { type: Type.STRING }, Maths: { type: Type.STRING }, Biology: { type: Type.STRING } } },
                    focus: { type: Type.STRING }
                  }
                }
              }
            }
          },
          dailyRoutine: {
            type: Type.OBJECT,
            properties: {
              weekday: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { time: { type: Type.STRING }, activity: { type: Type.STRING } } } },
              weekend: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { time: { type: Type.STRING }, activity: { type: Type.STRING } } } }
            }
          },
          tips: { type: Type.ARRAY, items: { type: Type.STRING } },
          mistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
          books: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                subject: { type: Type.STRING },
                recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          }
        },
        required: ["year1", "year2", "dailyRoutine", "tips", "mistakes", "books"]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate plan");
  }
  return JSON.parse(response.text.trim());
};


import { GoogleGenAI, Type } from "@google/genai";
import { BusinessIdea, IdeaRequest } from '../types';

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("未找到 API Key，请设置环境变量 API_KEY。");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBusinessIdea = async (request: IdeaRequest): Promise<BusinessIdea> => {
  const ai = getAIClient();

  const prompt = `
    Role: You are a visionary business consultant for the "ArtVenture Academy", helping young artists (13-18 years old) brainstorm business models.
    
    Task: Create a mini business proposal based on the following inputs:
    - Art Form: ${request.artForm}
    - Passion/Vibe: ${request.passion}
    - Target Audience: ${request.targetAudience}

    Output Requirement: Provide a JSON object with a catchy Concept Name, a Value Proposition, a Revenue Model suitable for a teen entrepreneur, and a Marketing Hook.
    IMPORTANT: The output content MUST be in Simplified Chinese (简体中文).
    Keep the tone inspiring, modern, and practical.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            conceptName: { type: Type.STRING },
            valueProposition: { type: Type.STRING },
            revenueModel: { type: Type.STRING },
            marketingHook: { type: Type.STRING }
          },
          required: ["conceptName", "valueProposition", "revenueModel", "marketingHook"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Gemini 未返回数据");
    }

    return JSON.parse(jsonText) as BusinessIdea;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      conceptName: "生成创意时出错",
      valueProposition: "我们暂时无法联系到 AI 顾问。",
      revenueModel: "请检查您的 API 密钥和网络连接。",
      marketingHook: "请稍后重试！"
    };
  }
};

export const generateImage = async (prompt: string, size: '1K' | '2K' | '4K'): Promise<string> => {
  const ai = getAIClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size
        }
      }
    });

    let imageUrl = '';
    
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          imageUrl = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("未生成图片数据");
    }

    return imageUrl;

  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};

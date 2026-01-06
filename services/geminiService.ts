
import { GoogleGenAI, Type } from "@google/genai";

// Initialize GoogleGenAI strictly with process.env.API_KEY as per instructions
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStrategyAnalysis = async (conflictDetails: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analiza este conflicto y sugiere acciones de respuesta estratégica. RESPONDE ÚNICAMENTE EN ESPAÑOL: ${conflictDetails}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskClassification: { type: Type.STRING },
            suggestedActions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "description"]
              }
            },
            longTermOutlook: { type: Type.STRING }
          },
          required: ["riskClassification", "suggestedActions", "longTermOutlook"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error de la API de Gemini:", error);
    return null;
  }
};

export const getDefinition = async (term: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Define el siguiente término técnico. 
      CONTEXTO: Gestión de conflictos sociales y mediación estratégica (Modelo Harvard).
      REGLA CRÍTICA: Debes ser extremadamente preciso. No confundas conceptos (ej: ZOPA es la zona de acuerdo, MAPAN es la alternativa fuera del acuerdo).
      TÉRMINO A DEFINIR: ${term}`,
      config: {
        systemInstruction: "Eres un Consultor Senior en Negociación y Resolución de Conflictos. Tu lenguaje es técnico, ejecutivo y preciso. Respondes exclusivamente en formato JSON siguiendo el esquema proporcionado.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            definition: { type: Type.STRING, description: "Definición técnica rigurosa y correcta del concepto solicitado." },
            application: { type: Type.STRING, description: "Importancia estratégica del concepto en la resolución de un conflicto real." },
            example: { type: Type.STRING, description: "Un ejemplo práctico aplicado a conflictos socio-ambientales o políticos." }
          },
          required: ["definition", "application", "example"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error obteniendo definición:", error);
    return null;
  }
};

export const generateConflictVisual = async (prompt: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Create a professional, high-concept, 3D cinematic visualization of a social or political conflict scenario. 
            Style: Corporate, clean, symbolic, high-end digital art for a strategy firm. 
            Context: ${prompt}.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Error generando imagen con Nano Banana:", error);
    return null;
  }
};

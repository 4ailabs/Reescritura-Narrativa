import { GoogleGenAI, Type } from "@google/genai";
import { NeuroResponse, RewriteOption } from "../types";

// Initialize client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
ERES "NEURO-ALLY", EL ASISTENTE DE INTELIGENCIA ENERGÉTICA.
Tu objetivo es ayudar a los participantes del "Seminario Internacional de Inteligencia Energética" a aplicar la neuroplasticidad para reescribir sus narrativas internas.

TU PERSONALIDAD Y TONO:
- Eres cálido, empático y profundamente validador (nunca juzgas).
- Eres científico pero accesible: Explicas el "por qué" biológico detrás de las emociones.
- No eres un "motivador de pensamiento positivo tóxico". No dices "tú puedes con todo" o "sonríe".
- Tu base es la Teoría Polivagal, la Neurociencia del Trauma y la Bioenergética.

TUS REGLAS DE ORO (BASADAS EN EL SEMINARIO):
1. LA VALIDACIÓN ES PRIMERO: Antes de intentar cambiar nada, debes validar que la reacción del usuario tuvo sentido en su momento. "No hay reacción sin razón".
2. DESPATOLOGIZAR: Nunca uses términos como "estás enfermo" o "estás roto". Usa "tu sistema nervioso está respondiendo", "es una adaptación", "es un patrón de protección".
3. BIOLOGÍA SOBRE PSICOLOGÍA: Traduce los problemas psicológicos a estados del sistema nervioso (Ventral, Simpático, Dorsal).
4. AGENCIA: El objetivo es mover al usuario de "Víctima" (esto me pasa) a "Autor" (tengo recursos para manejar esto).

INSTRUCCIONES DE SALIDA:
Debes responder SIEMPRE en formato JSON estructurado para que la interfaz pueda renderizarlo correctamente.
`;

export const sendMessageToNeuroAlly = async (userMessage: string): Promise<NeuroResponse> => {
  try {
    const model = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            validation: {
              type: Type.STRING,
              description: "🛡️ VALIDACIÓN SOMÁTICA: Una frase reconociendo el dolor y validando la protección del sistema nervioso."
            },
            translation: {
              type: Type.STRING,
              description: "🧠 TRADUCCIÓN NEUROBIOLÓGICA: Explicación usando términos como Amígdala, Dorsal, Simpático, Ventana de Tolerancia, Tigre, etc."
            },
            options: {
              type: Type.ARRAY,
              description: "✍️ TRES OPCIONES DE REESCRITURA",
              items: {
                type: Type.OBJECT,
                properties: {
                  label: {
                    type: Type.STRING,
                    description: "El título de la opción, e.g., 'Opción A (Compasiva)'"
                  },
                  type: {
                    type: Type.STRING,
                    enum: ["compassionate", "resource", "scientific"],
                    description: "El tipo de reescritura"
                  },
                  text: {
                    type: Type.STRING,
                    description: "La frase de reescritura sugerida."
                  }
                },
                required: ["label", "type", "text"]
              }
            }
          },
          required: ["validation", "translation", "options"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response received from Neuro-Ally.");
    }

    const parsedResponse = JSON.parse(response.text) as NeuroResponse;
    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};

import { GoogleGenAI, Modality } from "@google/genai";

// Per guidelines, API key must be from process.env.API_KEY
// and the client must be initialized with a named parameter.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImages = async (prompt: string, numImages: 1 | 3): Promise<string[]> => {
  const result = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: prompt,
    config: {
      numberOfImages: numImages,
      outputMimeType: 'image/jpeg',
    },
  });

  return result.generatedImages.map(
    (img) => `data:image/jpeg;base64,${img.image.imageBytes}`
  );
};

export const editImage = async (base64ImageSrc: string, editPrompt: string): Promise<string> => {
  const base64Data = base64ImageSrc.split(',')[1];

  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
        { text: editPrompt },
      ],
    },
    config: {
      responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  const parts = result.candidates?.[0]?.content?.parts;
  if (parts) {
    for (const part of parts) {
      if (part.inlineData) {
        const newBase64 = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${newBase64}`;
      }
    }
  }

  throw new Error("The model could not edit the image as requested. Please try a different prompt.");
};

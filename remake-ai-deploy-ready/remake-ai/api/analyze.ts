import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type, Schema } from '@google/genai';

const analysisResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    object_name: {
      type: Type.STRING,
      description: 'Common name of the primary everyday object shown in the image.'
    },
    material: {
      type: Type.STRING,
      description: 'Primary material(s) of the object (e.g., PET Plastic, Cardboard, Glass, Cotton Fabric, Aluminum).'
    },
    condition: {
      type: Type.STRING,
      description: 'Visible condition of the object based on the photograph (e.g., Clean & intact, Slightly worn, Crushed, Rusted).'
    },
    suggestions: {
      type: Type.ARRAY,
      description: 'Exactly three practical, safe, household-friendly reuse or upcycling ideas.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          materials: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          difficulty: {
            type: Type.STRING,
            enum: ['Easy', 'Medium', 'Hard']
          },
          estimated_time: { type: Type.STRING },
          safety_notes: { type: Type.STRING }
        },
        required: [
          'title',
          'description',
          'materials',
          'steps',
          'difficulty',
          'estimated_time',
          'safety_notes'
        ]
      }
    },
    recycling_advice: {
      type: Type.STRING,
      description: 'Clear, responsible recycling or disposal guidance if the object cannot be reused.'
    }
  },
  required: ['object_name', 'material', 'condition', 'suggestions', 'recycling_advice']
};

const SYSTEM_INSTRUCTION = `
You are ReMake AI, an expert sustainable product designer and circular economy educator.
Analyze the uploaded image of an everyday unused object.
1. Identify the primary object, its likely material, and its visible condition.
2. Provide exactly 3 creative, practical, and realistic reuse or upcycling ideas suitable for ordinary household use.
3. Strict Safety Rules:
   - NEVER recommend heating, melting, or burning plastics, foams, or treated woods (toxic fumes).
   - NEVER recommend reusing containers that held hazardous chemicals, motor oil, or pesticides for food, drinks, or planters.
   - NEVER recommend unsafe electrical modifications or high-risk power tool operations without explicit safety gear warnings.
   - Always include clear, practical safety_notes (e.g., sanding sharp edges, adult supervision when cutting).
4. Provide actionable recycling_advice (e.g., rinsing, removing labels/caps, separating mixed materials) for when reuse is unsuitable.
5. If the image does not clearly show a physical object (e.g., a blank screen or blurry wall), identify what is visible honestly and provide safe general guidance.
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return res.status(503).json({
      error: 'MISSING_API_KEY',
      message: 'GEMINI_API_KEY is not configured on the server.'
    });
  }

  try {
    const { imageBase64, mimeType } = req.body as {
      imageBase64?: string;
      mimeType?: string;
    };

    if (!imageBase64 || !mimeType) {
      return res.status(400).json({
        error: 'INVALID_INPUT',
        message: 'Both imageBase64 and mimeType are required.'
      });
    }

    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedMimeTypes.includes(mimeType)) {
      return res.status(400).json({
        error: 'UNSUPPORTED_FORMAT',
        message: 'Only JPEG, PNG, and WebP images are supported.'
      });
    }

    const approxBytes = Math.ceil((imageBase64.length * 3) / 4);
    if (approxBytes > 5.5 * 1024 * 1024) {
      return res.status(413).json({
        error: 'FILE_TOO_LARGE',
        message: 'Image exceeds the 5MB upload limit.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      contents: [
        {
          inlineData: {
            data: imageBase64,
            mimeType
          }
        },
        'Analyze this object and generate 3 safe household upcycling ideas plus responsible recycling advice.'
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: analysisResponseSchema,
        temperature: 0.4
      }
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error('Empty response returned from Gemini API.');
    }

    const parsedData = JSON.parse(rawText);
    return res.status(200).json(parsedData);
  } catch (err: unknown) {
    console.error('Gemini API Error:', err);
    const errorMessage =
      err instanceof Error ? err.message : 'Unexpected server error during image analysis.';

    if (errorMessage.includes('429') || errorMessage.toLowerCase().includes('quota')) {
      return res.status(429).json({
        error: 'RATE_LIMITED',
        message: 'AI service rate limit reached. Please wait a moment and try again.'
      });
    }

    return res.status(500).json({
      error: 'ANALYSIS_FAILED',
      message: 'Failed to analyze image with Gemini. Please try again.'
    });
  }
}

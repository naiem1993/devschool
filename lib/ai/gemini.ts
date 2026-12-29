import { GoogleGenAI } from '@google/genai'

/**
 * Gemini API ক্লায়েন্ট (@google/genai Interactions API)
 */
let aiClient: GoogleGenAI | null = null

function getGeminiClient(): GoogleGenAI {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('[gemini] GEMINI_API_KEY is missing in .env')
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  }
  return aiClient
}

/**
 * Gemini-কে কল করে টেক্সট জেনারেট করা
 */
export async function generateText({
  systemPrompt,
  userPrompt,
}: {
  systemPrompt: string
  userPrompt: string
  temperature?: number
  maxOutputTokens?: number
}): Promise<string> {
  const ai = getGeminiClient()
  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input: userPrompt,
    system_instruction: systemPrompt,
    store: false,
  })
  return interaction.output_text ?? ''
}

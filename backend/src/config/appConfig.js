const geminiApiKey = process.env.GEMINI_API_KEY?.trim() || '';
const groqApiKey = process.env.GROQ_API_KEY?.trim() || '';
const isUsableKey = key => key.length > 10 && !key.includes('your_') && !key.includes('placeholder');

export const appConfig = {
  port: Number(process.env.PORT) || 3001,
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173,https://unit-tests-generator.vercel.app')
    .split(',').map(origin => origin.trim()).filter(Boolean),
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  groqModel: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  maxCodeLength: 15000,
  hasGeminiKey: isUsableKey(geminiApiKey),
  hasGroqKey: isUsableKey(groqApiKey),
  geminiApiKey,
  groqApiKey,
};

if (!appConfig.hasGeminiKey && !appConfig.hasGroqKey) console.warn('⚠️  WARNING: Neither GEMINI_API_KEY nor GROQ_API_KEY is configured.');

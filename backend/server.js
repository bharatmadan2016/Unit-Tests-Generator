import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { appConfig } from './src/config/appConfig.js';
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js';
import testRoutes from './src/routes/testRoutes.js';

const app = express();
app.use(cors({
    origin(origin, callback) {
      // Allow non-browser clients (curl, health checks) and configured browser origins.
      if (!origin || appConfig.clientOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS origin not allowed: ${origin}`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json({ limit: '1mb' }));
app.use('/api', testRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(appConfig.port, '0.0.0.0', () => {
  console.log(`\n🚀 AI Unit Test Generator backend running on http://localhost:${appConfig.port}`);
  console.log(`   Gemini: ${appConfig.hasGeminiKey ? '✅' : '❌'}  Groq fallback: ${appConfig.hasGroqKey ? '✅' : '❌'}\n`);
});

export default app;

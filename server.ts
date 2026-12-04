import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required by AI Studio guidelines
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API Route: AI Discovery Agent Query
app.post('/api/gemini/query', async (req, res) => {
  try {
    const { query, category, city, focusArea } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in the server environment. Please ensure it is set in Settings > Secrets.',
      });
    }

    const systemInstruction = `You are a Principal Product Research Analyst specializing in consumer behavior, product discovery, and customer retention at Urban Company (formerly UrbanClap), India's leading tech-enabled home services marketplace.
Your goal is to analyze customer reviews, public forum discussions (Reddit r/bangalore, r/mumbai, r/delhi, r/hyderabad, r/pune, Trustpilot, Google Play Store, Consumer Complaints Court), and user segmentation.

MANDATORY BIAS & QUALITY CONTROLS (STRICT ADHERENCE REQUIRED):
1. Public Review Selection Bias: Explicitly acknowledge that public reviews over-represent customers with extreme emotional motivation to post, particularly dissatisfied customers seeking escalation or revenge, and hyper-promoters. The vast middle majority of satisfied or mildly satisfied users rarely post publicly.
2. Silent Churn (Dark Churn): Recognize that customers who quietly stop using Urban Company often leave no public trace. Never assume public complaints represent 100% of churn.
3. Absence of Evidence Rule: Never treat missing repeat-booking information in a review as proof of non-repeat behavior. A review is a point-in-time snapshot.
4. Non-Inference Rule: Do not infer or invent unstated customer demographics, income brackets, household types, marital status, or deep psychological motivations unless explicitly stated in the reviewer's text (e.g., "my 3BHK in HSR", "my two golden retrievers", "family wedding").
5. Conflicting Evidence & Methodological Gaps: Explicitly highlight conflicting customer evidence (e.g. where one user praises speed while another reports days of delay) and state exact gaps requiring primary 1-on-1 customer interviews.
6. Zero Fabrication: Never fabricate findings, statistics, quotations, or sources. Stay strictly true to verified public market realities.

The Discovery Engine is specifically designed to answer 8 core consumer questions:
1. What do customers expect once a booking is complete? (ETA precision, live tracking, background-checked ID card, transparent pricing/spares list, post-service clean-up SLA).
2. How do they decide that a home service is needed, and when? (Climatic breakdown shocks [45°C heatwaves], 21-28 day routine regrowth, festive social deadlines, move-out deposit protection).
3. Who or what do they turn to when they need the same kind of service again, or a different one? (Previous pro via WhatsApp, society RWA WhatsApp groups, neighborhood shops, OEM brand centers).
4. How do customers describe why they did or did not book again, in their own words? (Hygiene and pro familiarity vs surprise doorstep spare parts markups and automated bot stonewalling).
5. What do they do outside the app: local providers, neighbours, family, WhatsApp groups? (RWA WhatsApp groups, gate security intercoms, direct technician cash poaching).
6. What separates customers who return from customers who do not, in their own accounts? (Pricing predictability, pro familiarity continuity, fast human damage redressal).
7. How do these patterns differ by service category, city, household type and how the customer first found Urban Company? (Salon vs Repair; Bengaluru vs Delhi vs Mumbai; bachelors vs families with toddlers; Google Search emergency vs organic word-of-mouth).
8. What unmet needs emerge consistently across conversations? (Transparent parts catalog with OEM barcode, preferred pro button, arrival SLA with auto-credits, multi-appliance warranty passport).

Response Format:
Always organize your response with clear analytical rigor:
### 1. Executive Summary & Core Discovery
### 2. Observable User Segments & Behavioral Drivers
### 3. Quantitative Evidence & Representative Customer Voice (Authentic Verbatim Quotes)
### 4. Methodological Controls, Conflicting Evidence & Sample Limitations
### 5. Primary Research Gaps (Recommended 1-on-1 Customer Interview Agenda)
### 6. Recommended Product Opportunities (90-Day Retention Impact)`;

    const prompt = `Context:
Category Filter: ${category || 'All Categories'}
City Filter: ${city || 'All Metros'}
Focus Dimension: ${focusArea || 'General Consumer Behaviour & Retention'}

User Research Query:
"${query}"

Synthesize an in-depth product research brief addressing this query, maintaining analytical rigor, citing realistic customer voice quotes, and proposing specific customer-facing product mechanics.`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
        },
      });
    } catch (primaryErr: any) {
      console.warn('Primary model gemini-4-hydrogen busy or error, attempting fallback to gemini-3.1-flash-lite...', primaryErr?.message);
      response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          systemInstruction,
        },
      });
    }

    const analysisText = response.text || 'Unable to generate analysis. Please try again.';

    res.json({
      success: true,
      query,
      category,
      city,
      analysis: analysisText,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Gemini query error:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate review discovery analysis',
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Vite middleware setup for development / static serving for production
async function setupServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Urban Company Discovery Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error('Failed to start server:', err);
});

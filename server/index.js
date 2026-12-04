import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { GoogleGenAI } from '@google/genai'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

const app = express()
const PORT = 5000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json({ limit: '10kb' }))

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is missing. Check your .env file.')
  process.exit(1)
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

app.get('/', (req, res) => {
  res.json({ message: 'AdaptIQ AI backend is running.' })
})

app.post('/api/adapt', async (req, res) => {
  try {
    const { command } = req.body

    if (!command || typeof command !== 'string' || !command.trim()) {
      return res.status(400).json({
        error: 'Please enter a workspace request.',
      })
    }

    if (command.length > 500) {
      return res.status(400).json({
        error: 'Your request must be under 500 characters.',
      })
    }

    const prompt = `
You are the intent understanding engine for AdaptIQ,
an intelligent adaptive business analytics workspace.

Understand the user's request and return ONLY valid JSON.

Choose exactly one task:
- overview
- transactions
- revenue
- customers

Return this JSON structure:
{
  "task": "overview",
  "title": "Short dashboard title",
  "subtitle": "One sentence describing the task",
  "priority": "low",
  "reason": "Brief explanation of why this workspace is suitable"
}

Priority must be low, medium, or high.
Use high for urgent failures, risks, or problems.
Use medium for analysis and investigation.
Use low for general exploration.

Do not invent business data or claim to have analysed
real transactions. You are only identifying user intent.

User request: ${command.trim()}
`

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    })

    const result = JSON.parse(response.text)

    const validTasks = [
      'overview',
      'transactions',
      'revenue',
      'customers',
    ]

    if (!validTasks.includes(result.task)) {
      throw new Error('Gemini returned an invalid task.')
    }

    if (!['low', 'medium', 'high'].includes(result.priority)) {
      result.priority = 'medium'
    }

    res.json({
      success: true,
      ...result,
    })
  } catch (error) {
    console.error('Gemini API error:', error.message)

    res.status(500).json({
      error: 'Unable to understand the request right now. Please try again.',
    })
  }
})

app.listen(PORT, () => {
  console.log(`AdaptIQ backend running at http://localhost:${PORT}`)
})
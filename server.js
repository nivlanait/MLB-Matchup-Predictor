import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }))

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY

if (!ANTHROPIC_API_KEY) {
  console.error('\n❌ Missing ANTHROPIC_API_KEY in .env file')
  console.error('   Copy .env.example to .env and paste your key.\n')
  process.exit(1)
}

app.post('/api/messages', async (req, res) => {
  try {
    console.log(`→ Forwarding to Anthropic (model: ${req.body.model})`)

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Anthropic API error:', data)
      return res.status(response.status).json(data)
    }

    console.log(`← Got response (stop_reason: ${data.stop_reason})`)
    res.json(data)
  } catch (error) {
    console.error('Proxy error:', error)
    res.status(500).json({ error: 'Internal server error', message: error.message })
  }
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', hasKey: !!ANTHROPIC_API_KEY })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`\n✓ Diamond Dossier API running on http://localhost:${PORT}\n`)
})

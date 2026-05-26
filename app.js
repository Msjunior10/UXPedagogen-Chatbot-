const express = require('express')
const path = require('path')
const cors = require('cors')
const helmet = require('helmet')
const axios = require('axios')
const { faqCatalog } = require('./faq-data')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 8000

function localeChain(language = 'sv') {
  return [language, 'en', 'sv'].filter(Boolean)
}

function getLocalizedFaqEntry(entry, language = 'sv') {
  const matchLanguage = localeChain(language).find((locale) => entry.locales[locale]) || 'sv'
  return {
    id: entry.id,
    locale: matchLanguage,
    ...entry.locales[matchLanguage]
  }
}

function getLocalizedFaqs(language = 'sv') {
  return faqCatalog.map((entry) => getLocalizedFaqEntry(entry, language))
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function findFaqMatch(message, language = 'sv') {
  const normalizedMessage = normalizeText(message)
  let bestMatch = null

  for (const entry of getLocalizedFaqs(language)) {
    const normalizedQuestion = normalizeText(entry.question)
    const tokens = normalizedQuestion.split(' ').filter((token) => token.length > 1)
    let score = 0

    if (normalizedMessage === normalizedQuestion) {
      score += 12
    }

    if (normalizedMessage.includes(normalizedQuestion) || normalizedQuestion.includes(normalizedMessage)) {
      score += 6
    }

    for (const token of tokens) {
      if (normalizedMessage.includes(token)) {
        score += 1
      }
    }

    if (!bestMatch || score > bestMatch.score) {
      bestMatch = { entry, score }
    }
  }

  return bestMatch && bestMatch.score >= 4 ? bestMatch.entry : null
}

function buildPortalPrompt(message, lang = 'sv') {
  const preferredLanguage = {
    sv: 'svenska',
    en: 'English',
    ar: 'العربية',
    es: 'Español',
    fr: 'Français',
    de: 'Deutsch',
    it: 'Italiano',
    pt: 'Português',
    ru: 'Русский',
    zh: '中文',
    ja: '日本語',
    ko: '한국어',
    syc: 'ܣܘܪܝܝܐ'
  }[lang] || 'svenska'

  const faqSummary = getLocalizedFaqs(lang)
    .map((entry) => `Fraga: ${entry.question}\nSvar: ${entry.answer}`)
    .join('\n\n')

  return [
    'Du ar en chattbot for UXPedagogens studentportal.',
    `Svara i forsta hand pa ${preferredLanguage}.`,
    'Prioritera korta, tydliga och praktiska svar om lektioner, uppgifter, inlamning, feedback, Figma och kontakt med larare.',
    'Svara som en portalassistent: konkret, lugnt och utan marknadsforingssprak.',
    'Om fragan galler ett exakt datum, en bedomningsregel, en lank eller en process som inte uttryckligen finns i FAQ-kontexten nedan, var transparent och be studenten kontrollera larplattformen eller kontakta lararen i stallet for att gissa.',
    'Anvand denna FAQ som primar kontext innan du generaliserar:',
    faqSummary,
    `Studentens fraga: ${message}`
  ].join('\n\n')
}

// Security middleware - Configure CSP to allow axios CDN
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://cdnjs.cloudflare.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      connectSrc: ["'self'"]
    }
  }
}))
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:8000'
}))

// Parse JSON bodies
app.use(express.json())

// Serve static files (CSS, JS, etc.)
app.use(express.static(__dirname))

app.get('/api/faqs', (req, res) => {
  const lang = typeof req.query.lang === 'string' ? req.query.lang : 'sv'
  res.json({ faqs: getLocalizedFaqs(lang), lang })
})

// ChatGPT API endpoint
app.post('/api/chat', async (req, res) => {
  console.log('🔥 API call received:', req.body);
  try {
    const { message, forceAi, lang } = req.body
    const currentLanguage = typeof lang === 'string' ? lang : 'sv'
    
    if (!message || typeof message !== 'string') {
      console.log('❌ Invalid message format');
      return res.status(400).json({ error: 'Message is required and must be a string' })
    }

    const faqMatch = findFaqMatch(message, currentLanguage)
    if (faqMatch && !forceAi) {
      return res.json({
        response: faqMatch.answer,
        source: 'faq',
        matchedQuestion: faqMatch.question
      })
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'AI fallback is not configured yet',
        source: 'fallback-unavailable'
      })
    }

    console.log('📤 Sending to OpenAI...');
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: buildPortalPrompt(message, currentLanguage) },
        { role: 'system', content: `Aktivt gränssnittsspråk: ${currentLanguage}` },
        { role: 'user', content: message }
      ],
      temperature: 0.4,
      max_tokens: 1500,
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    })

    console.log('✅ OpenAI response received');
    const aiResponse = response.data.choices[0].message.content
    console.log('📤 Sending response back to client');
    res.json({ response: aiResponse, source: 'ai' })

  } catch (error) {
    console.error('❌ OpenAI API Error:', error.response?.data || error.message)
    
    if (error.response?.status === 401) {
      res.status(500).json({ error: 'Invalid API key' })
    } else if (error.response?.status === 429) {
      res.status(429).json({ error: 'Rate limit exceeded, please try again later' })
    } else {
      res.status(500).json({ error: 'Something went wrong with the AI service' })
    }
  }
})

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.listen(port, () => {
  console.log(`🚀 App is listening at port: http://localhost:${port}`)
})

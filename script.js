const faqCatalog = window.faqCatalog || []

const faqLocaleFallbacks = {}

const elements = {
  chatMessages: document.getElementById('chat-messages'),
  faqOverview: document.getElementById('faq-overview'),
  suggestionList: document.getElementById('suggestion-list'),
  submitButton: document.getElementById('submit-btn'),
  aiButton: document.getElementById('ai-handoff-btn'),
  refreshButton: document.getElementById('refresh-suggestions'),
  input: document.getElementById('word-input'),
  status: document.getElementById('assistant-status')
}

const state = {
  faqs: [],
  lastUserMessage: '',
  suggestionIndex: 0,
  bootstrapped: false
}

function localeChain(language) {
  return [language, faqLocaleFallbacks[language], 'en', 'sv'].filter(Boolean)
}

function getLocalizedFaqEntry(entry, language) {
  const matchLanguage = localeChain(language).find((locale) => entry.locales[locale])
  return {
    id: entry.id,
    ...entry.locales[matchLanguage]
  }
}

function getLocalizedFaqs(language) {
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

function findLocalFaqMatch(message, language) {
  const normalizedMessage = normalizeText(message)
  let bestMatch = null

  for (const faq of getLocalizedFaqs(language)) {
    const normalizedQuestion = normalizeText(faq.question)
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
      bestMatch = { faq, score }
    }
  }

  return bestMatch && bestMatch.score >= 4 ? bestMatch.faq : null
}

function setAssistantStatus(text) {
  elements.status.textContent = text
}

function createMessage(role, text, options = {}) {
  const message = document.createElement('article')
  message.className = `message ${role}-message`
  message.dir = 'auto'

  if (options.source) {
    message.dataset.source = options.source
  }

  const meta = document.createElement('div')
  meta.className = 'message-meta'

  const sender = document.createElement('span')
  sender.textContent = role === 'assistant' ? t('assistant-name') : t('user-name')
  meta.appendChild(sender)

  if (options.badgeKey) {
    const badge = document.createElement('span')
    badge.className = 'message-badge'
    badge.textContent = t(options.badgeKey)
    meta.appendChild(badge)
  }

  const body = document.createElement('div')
  body.textContent = text

  message.append(meta, body)
  elements.chatMessages.appendChild(message)
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight
}

function clearChat() {
  elements.chatMessages.innerHTML = ''
}

function renderStarterMessage() {
  clearChat()
  createMessage('assistant', t('start-message'), {
    badgeKey: 'start-badge',
    source: 'faq'
  })
}

function setLoadingState(isLoading, buttonMode = 'faq') {
  const targetButton = buttonMode === 'ai' ? elements.aiButton : elements.submitButton
  targetButton.innerHTML = isLoading ? '<span class="loading"></span>' : t(buttonMode === 'ai' ? 'ai-handoff-button' : 'send-button')
  elements.submitButton.disabled = isLoading
  elements.aiButton.disabled = isLoading
}

function rotateSuggestions() {
  if (!state.faqs.length) {
    return []
  }

  const visibleCount = Math.min(5, state.faqs.length)
  const suggestions = []

  for (let index = 0; index < visibleCount; index += 1) {
    suggestions.push(state.faqs[(state.suggestionIndex + index) % state.faqs.length])
  }

  state.suggestionIndex = (state.suggestionIndex + visibleCount) % state.faqs.length
  return suggestions
}

function renderSuggestionChips() {
  elements.suggestionList.innerHTML = ''

  rotateSuggestions().forEach((faq) => {
    const chip = document.createElement('button')
    chip.type = 'button'
    chip.className = 'suggestion-chip'
    chip.textContent = faq.question
    chip.dir = 'auto'
    chip.addEventListener('click', () => {
      void sendMessage(faq.question)
    })
    elements.suggestionList.appendChild(chip)
  })
}

function renderFaqOverview() {
  elements.faqOverview.innerHTML = ''

  state.faqs.slice(0, 6).forEach((faq) => {
    const item = document.createElement('li')
    item.textContent = faq.question
    item.dir = 'auto'
    elements.faqOverview.appendChild(item)
  })
}

function refreshFaqsForLanguage(language, resetChat = true) {
  state.faqs = getLocalizedFaqs(language)
  state.suggestionIndex = 0
  renderFaqOverview()
  renderSuggestionChips()
  setAssistantStatus(t('status-default'))
  if (resetChat) {
    state.lastUserMessage = ''
    renderStarterMessage()
  }
}

async function sendMessage(message, options = {}) {
  const trimmedMessage = message.trim()

  if (!trimmedMessage) {
    return
  }

  const { forceAi = false } = options
  const language = typeof currentLanguage === 'string' ? currentLanguage : 'en'

  state.lastUserMessage = trimmedMessage
  createMessage('user', trimmedMessage)
  elements.input.value = ''
  setAssistantStatus(t(forceAi ? 'loading-ai-status' : 'loading-faq-status'))

  if (!forceAi) {
    const faqMatch = findLocalFaqMatch(trimmedMessage, language)
    if (faqMatch) {
      createMessage('assistant', faqMatch.answer, {
        badgeKey: 'faq-badge',
        source: 'faq'
      })
      setAssistantStatus(t('response-faq-status'))
      return
    }
  }

  setLoadingState(true, forceAi ? 'ai' : 'faq')

  try {
    const response = await axios.post('/api/chat', {
      message: trimmedMessage,
      forceAi,
      lang: language
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })

    createMessage('assistant', response.data.response, {
      badgeKey: response.data.source === 'ai' ? 'ai-badge' : 'faq-badge',
      source: response.data.source
    })

    setAssistantStatus(t(response.data.source === 'ai' ? 'response-ai-status' : 'response-faq-status'))
  } catch (error) {
    const errorText = error.response?.status === 503 ? t('ai-unavailable') : t('no-faq-no-ai')
    createMessage('assistant', errorText, {
      badgeKey: 'error-badge',
      source: 'system'
    })
    setAssistantStatus(t('cannot-ai-status'))
    console.error('Chat request failed', error.response?.data || error.message)
  } finally {
    setLoadingState(false, forceAi ? 'ai' : 'faq')
  }
}

function handleSubmit() {
  void sendMessage(elements.input.value)
}

function handleAiHandoff() {
  const message = elements.input.value.trim() || state.lastUserMessage

  if (!message) {
    createMessage('assistant', t('choose-question-first'), {
      badgeKey: 'tips-badge',
      source: 'system'
    })
    return
  }

  void sendMessage(message, { forceAi: true })
}

elements.submitButton.addEventListener('click', handleSubmit)
elements.aiButton.addEventListener('click', handleAiHandoff)
elements.refreshButton.addEventListener('click', renderSuggestionChips)
elements.input.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    handleSubmit()
  }
})

document.addEventListener('languageChanged', (event) => {
  refreshFaqsForLanguage(event.detail.language, true)
  state.bootstrapped = true
})

document.addEventListener('DOMContentLoaded', () => {
  if (!state.bootstrapped) {
    const language = typeof currentLanguage === 'string' ? currentLanguage : 'en'
    refreshFaqsForLanguage(language, true)
    state.bootstrapped = true
  }
})
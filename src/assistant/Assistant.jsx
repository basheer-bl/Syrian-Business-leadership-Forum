import { useState, useRef, useEffect } from 'react'
import { contact as forumContact } from '../shared/contactDetails.js'
import { AnimatePresence, m } from 'framer-motion'
import { tr } from '../shared/siteCopy.js'
import { X, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function answerLink(link, lang) {
  if (
    typeof link?.path !== 'string' ||
    typeof link.label !== 'string' ||
    !link.path.startsWith('/')
  )
    return null

  const url = new URL(link.path, window.location.origin)
  if (url.origin !== window.location.origin) return null

  url.searchParams.set('lang', lang)
  return { label: link.label, to: url.pathname + url.search + url.hash }
}

export default function Assistant({ lang, open, close }) {
  const [messages, setMessages] = useState([]),
    [input, setInput] = useState(''),
    [pending, setPending] = useState(false)
  const requestInFlight = useRef(false),
    log = useRef(null)
  const ar = lang === 'ar'
  const fallbackMessage = ar
    ? 'تعذّر الوصول إلى المساعد الآن. يمكنك التواصل مع المساعدة التنفيذية لانا الطويل.'
    : 'The assistant is unavailable right now. You can contact executive assistant Lana Altaweel.'
  const suggestions = ar
    ? [
        ['الفرص الصناعية', 'ما هي أمثلة الفرص المتاحة في قطاع الصناعة؟'],
        ['طلب دراسة', 'كيف أطلب دراسة الجدوى؟'],
      ]
    : [
        [
          'Manufacturing projects',
          'What are examples of manufacturing opportunities?',
        ],
        ['Request a study', 'How do I request a feasibility study?'],
      ]
  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [open, messages, pending])

  async function send(question) {
    const value = question.trim()
    if (!value || requestInFlight.current) return
    const lastReply = [...messages]
      .reverse()
      .find((message) => message.from === 'bot')
    requestInFlight.current = true
    setPending(true)
    setInput('')
    setMessages((history) => [...history, { from: 'user', text: value }])
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 25000)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: value,
          lang,
          previousTopic: lastReply?.topic,
          afterClarification: lastReply?.kind === 'clarification',
        }),
        signal: controller.signal,
      })
      const reply = await response.json()
      if (
        (!response.ok && response.status !== 429) ||
        typeof reply.text !== 'string'
      )
        throw new Error('Assistant unavailable')
      setMessages((history) => [
        ...history,
        {
          from: 'bot',
          text: reply.text,
          kind: reply.kind,
          topic: reply.topic,
          link: answerLink(reply.link, lang),
          contact: reply.kind === 'handoff' ? forumContact : null,
        },
      ])
    } catch {
      setMessages((history) => [
        ...history,
        { from: 'bot', text: fallbackMessage, contact: forumContact },
      ])
    } finally {
      window.clearTimeout(timeout)
      requestInFlight.current = false
      setPending(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <m.aside
          className="assistant-panel"
          aria-label={tr(lang, 'assistant')}
          initial={{ x: ar ? -30 : 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: ar ? -30 : 30, opacity: 0 }}
        >
          <div className="assistant-head">
            <div className="assistant-head-copy">
              <b>{tr(lang, 'assistant')}</b>
              <span>{tr(lang, 'assistantSub')}</span>
            </div>
            <button
              className="icon-btn"
              type="button"
              onClick={close}
              aria-label={tr(lang, 'close')}
            >
              <X size={19} />
            </button>
          </div>
          <div
            className="assistant-messages"
            role="log"
            aria-label={ar ? 'المحادثة' : 'Conversation'}
            ref={log}
          >
            <div className="chat-message bot">{tr(lang, 'chatGreeting')}</div>
            {messages.map((message, index) => (
              <div className={'chat-message ' + message.from} key={index}>
                <div dir="auto">{message.text}</div>
                {message.link && (
                  <Link
                    className="assistant-answer-link"
                    to={message.link.to}
                    onClick={close}
                  >
                    {message.link.label}
                  </Link>
                )}
                {message.contact && (
                  <div className="assistant-contact">
                    <a
                      className="assistant-contact-phone"
                      href={'tel:' + message.contact.phone}
                    >
                      <span>
                        {ar ? 'اتصل بلانا الطويل' : 'Call Lana Altaweel'}
                      </span>
                      <bdi dir="ltr">{message.contact.phone}</bdi>
                    </a>
                    <a href={'mailto:' + message.contact.email}>
                      <bdi dir="ltr">{message.contact.email}</bdi>
                    </a>
                  </div>
                )}
              </div>
            ))}
            {pending && (
              <div className="chat-message bot assistant-pending" role="status">
                {ar ? 'لحظة من فضلك…' : 'One moment…'}
              </div>
            )}
          </div>
          <div className="chat-suggestions">
            {suggestions.map(([label, question]) => (
              <button
                type="button"
                key={label}
                disabled={pending}
                onClick={() => send(question)}
              >
                {label}
              </button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault()
              send(input)
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={600}
              dir="auto"
              aria-label={ar ? 'رسالتك' : 'Your message'}
              placeholder={tr(lang, 'chatPlaceholder')}
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label={tr(lang, 'sendMessage')}
            >
              <ArrowUpRight size={19} />
            </button>
          </form>
          <p className="chat-disclaimer">
            {ar
              ? 'تجنّب مشاركة كلمات المرور أو بيانات الدفع في المحادثة.'
              : 'Keep passwords and payment details out of the chat.'}
          </p>
        </m.aside>
      )}
    </AnimatePresence>
  )
}

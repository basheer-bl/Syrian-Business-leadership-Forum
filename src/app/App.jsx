import React, { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { tr } from '../shared/siteCopy.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import RoutesMotion from './RoutesMotion.jsx'
import { initialLanguage, saveLanguage } from '../shared/language.js'

const Assistant = React.lazy(() => import('../assistant/Assistant.jsx'))

function FloatingActions({ lang, onChat }) {
  return (
    <button
      className="assistant-fab"
      onClick={onChat}
      aria-label={tr(lang, 'assistant')}
    >
      <span className="assistant-fab-mark" aria-hidden="true">
        <MessageCircle size={18} />
      </span>
      <span>{tr(lang, 'assistant')}</span>
    </button>
  )
}

export default function App() {
  const [lang, setLangState] = useState(initialLanguage)
  const [menu, setMenu] = useState(false)
  const [chat, setChat] = useState(false)
  const [chatOpened, setChatOpened] = useState(false)
  const rtl = lang === 'ar'
  const setLang = (value) => {
    saveLanguage(value)
    setLangState(value)
  }
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
  }, [lang, rtl])
  const openChat = () => {
    setChatOpened(true)
    setChat(true)
  }
  return (
    <div className={rtl ? 'app rtl' : 'app'} lang={lang}>
      <Header lang={lang} setLang={setLang} menu={menu} setMenu={setMenu} />
      <RoutesMotion lang={lang} />
      <Footer lang={lang} setChat={openChat} />
      <FloatingActions lang={lang} onChat={openChat} />
      {chatOpened && (
        <React.Suspense fallback={null}>
          <Assistant lang={lang} open={chat} close={() => setChat(false)} />
        </React.Suspense>
      )}
    </div>
  )
}

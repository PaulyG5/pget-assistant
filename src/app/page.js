'use client'

import { useState, useRef, useEffect } from 'react'

const QUICK_ACTIONS = [
  { icon: "✉️", label: "Draft an Email", prompt: "Help me draft a professional email to " },
  { icon: "📋", label: "Booking Confirmation", prompt: "Draft a booking confirmation for a client traveling from " },
  { icon: "📱", label: "Social Post", prompt: "Write a professional social media post for PGET about " },
  { icon: "💰", label: "Check My KPIs", prompt: "Based on my PGET targets, help me evaluate this: " },
  { icon: "🎙️", label: "Bland.ai Script", prompt: "Write a script for my Bland.ai receptionist to handle " },
  { icon: "🧠", label: "Think Through a Decision", prompt: "Help me think through this business decision: " },
]

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '14px 18px' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: '50%', background: '#C9A84C',
          animation: 'bounce 1.2s infinite',
          animationDelay: `${i * 0.2}s`
        }} />
      ))}
    </div>
  )
}

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: 16,
      animation: 'fadeSlideIn 0.3s ease forwards',
    }}>
      {!isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, marginRight: 10, flexShrink: 0, marginTop: 2,
          boxShadow: '0 2px 8px rgba(201,168,76,0.3)'
        }}>G</div>
      )}
      <div style={{
        maxWidth: '75%',
        background: isUser
          ? 'linear-gradient(135deg, #C9A84C, #A07828)'
          : 'rgba(255,255,255,0.04)',
        border: isUser ? 'none' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        padding: '12px 16px',
        color: isUser ? '#1a1a1a' : '#e8e0d0',
        fontSize: 14,
        lineHeight: 1.65,
        fontFamily: "'Georgia', serif",
        boxShadow: isUser ? '0 4px 16px rgba(201,168,76,0.2)' : 'none',
        whiteSpace: 'pre-wrap',
      }}>
        {msg.content}
      </div>
    </div>
  )
}

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)

  const handleSubmit = () => {
    if (password === 'ShoMook26') {
      onLogin()
    } else {
      setError(true)
      setShaking(true)
      setPassword('')
      setTimeout(() => setShaking(false), 500)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div style={{
      height: '100dvh',
      background: '#0f0e0c',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Trebuchet MS', sans-serif",
    }}>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }
        @keyndef fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input:focus { outline: none; }
      `}</style>
      <div style={{
        animation: 'fadeIn 0.4s ease forwards',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        width: '100%',
        maxWidth: 340,
        padding: '0 24px',
      }}>
        {/* Logo */}
        <div style={{
          width: 64, height: 64, borderRadius: 16,
          background: 'linear-gradient(135deg, #C9A84C, #6B4F12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, boxShadow: '0 8px 32px rgba(201,168,76,0.3)',
        }}>🚗</div>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.5px' }}>
            PGET Executive Assistant
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', textTransform: 'uppercase', marginTop: 4 }}>
            Private Access Only
          </div>
        </div>

        {/* Password Input */}
        <div style={{
          width: '100%',
          animation: shaking ? 'shake 0.5s ease' : 'none',
        }}>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(false) }}
            onKeyDown={handleKey}
            placeholder="Enter password"
            autoFocus
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.05)',
              border: error ? '1px solid #ef4444' : '1px solid rgba(201,168,76,0.3)',
              borderRadius: 12,
              padding: '14px 16px',
              color: '#e8e0d0',
              fontSize: 15,
              fontFamily: "'Trebuchet MS', sans-serif",
              textAlign: 'center',
              letterSpacing: '2px',
              boxSizing: 'border-box',
            }}
          />
          {error && (
            <div style={{ color: '#ef4444', fontSize: 12, textAlign: 'center', marginTop: 8 }}>
              Incorrect password. Try again.
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button onClick={handleSubmit} style={{
          width: '100%',
          background: 'linear-gradient(135deg, #C9A84C, #A07828)',
          border: 'none',
          borderRadius: 12,
          padding: '14px',
          color: '#1a1a1a',
          fontSize: 14,
          fontWeight: 700,
          cursor: 'pointer',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          boxShadow: '0 4px 16px rgba(201,168,76,0.3)',
        }}>
          Enter
        </button>
      </div>
    </div>
  )
}

export default function PGETAssistant() {
  const [unlocked, setUnlocked] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Good to see you, Pauly. I'm fully briefed on PGET — your routes, KPIs, tech stack, and how you operate. What do you need handled today?"
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (text) => {
    const userText = text || input.trim()
    if (!userText || loading) return
    setInput('')

    const newMessages = [...messages, { role: 'user', content: userText }]
    setMessages(newMessages)
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      })
      const data = await response.json()
      const reply = data.content?.[0]?.text || 'Sorry, I had trouble with that. Try again.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection issue. Please try again.' }])
    }
    setLoading(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: "Good to see you, Pauly. I'm fully briefed on PGET — your routes, KPIs, tech stack, and how you operate. What do you need handled today?"
    }])
  }

  if (!unlocked) return <LoginScreen onLogin={() => setUnlocked(true)} />

  return (
    <div style={{
      height: '100dvh',
      background: '#0f0e0c',
      fontFamily: "'Trebuchet MS', sans-serif",
      color: '#e8e0d0',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: 680,
      margin: '0 auto',
    }}>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 2px; }
        textarea:focus { outline: none; }
        textarea { resize: none; }
        ::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(201,168,76,0.2)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(201,168,76,0.03)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, #C9A84C, #6B4F12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: '0 4px 16px rgba(201,168,76,0.25)',
          }}>🚗</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.5px' }}>
              PGET Executive Assistant
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              PG Executive Transport · Private AI
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#4ade80',
            boxShadow: '0 0 8px rgba(74,222,128,0.6)',
          }} />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>ONLINE</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 20px',
        background: 'rgba(0,0,0,0.2)',
        flexShrink: 0,
      }}>
        {['chat', 'quick actions'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '11px 14px',
            fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase',
            color: activeTab === tab ? '#C9A84C' : 'rgba(255,255,255,0.3)',
            borderBottom: activeTab === tab ? '2px solid #C9A84C' : '2px solid transparent',
            marginBottom: -1, fontWeight: activeTab === tab ? 700 : 400,
            transition: 'all 0.2s',
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {activeTab === 'quick actions' && (
          <div style={{ padding: 20, flex: 1, overflowY: 'auto' }}>
            <div style={{ marginBottom: 16, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
              Tap a quick action to pre-fill the chat — then customize and send.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {QUICK_ACTIONS.map((action, i) => (
                <button key={i} onClick={() => {
                  setActiveTab('chat')
                  setInput(action.prompt)
                  setTimeout(() => inputRef.current?.focus(), 100)
                }} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  borderRadius: 12, padding: '14px 12px',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.2s',
                  color: '#e8e0d0',
                }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{action.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#C9A84C' }}>{action.label}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 3, lineHeight: 1.4 }}>
                    {action.prompt}...
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'chat' && (
          <>
            <div style={{
              flex: 1, overflowY: 'auto', padding: '20px 16px 8px',
              display: 'flex', flexDirection: 'column',
            }}>
              {messages.map((msg, i) => <Message key={i} msg={msg} />)}
              {loading && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, flexShrink: 0,
                  }}>G</div>
                  <div style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '18px 18px 18px 4px',
                  }}>
                    <TypingIndicator />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div style={{
              padding: '10px 14px 16px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(0,0,0,0.3)',
              flexShrink: 0,
            }}>
              <div style={{
                display: 'flex', gap: 8, alignItems: 'flex-end',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(201,168,76,0.25)',
                borderRadius: 14, padding: '10px 12px',
              }}>
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask me anything about PGET, draft an email, write content..."
                  rows={1}
                  style={{
                    flex: 1, background: 'none', border: 'none',
                    color: '#e8e0d0', fontSize: 14, lineHeight: 1.5,
                    fontFamily: "'Trebuchet MS', sans-serif",
                    maxHeight: 120, overflowY: 'auto',
                  }}
                  onInput={e => {
                    e.target.style.height = 'auto'
                    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
                  }}
                />
                <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                  <button onClick={clearChat} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.25)', fontSize: 18, padding: 4,
                    borderRadius: 6, lineHeight: 1,
                  }} title="Clear chat">↺</button>
                  <button onClick={() => sendMessage()} disabled={!input.trim() || loading} style={{
                    width: 34, height: 34, borderRadius: 9, border: 'none',
                    background: input.trim() && !loading
                      ? 'linear-gradient(135deg, #C9A84C, #A07828)'
                      : 'rgba(255,255,255,0.08)',
                    cursor: input.trim() && !loading ? 'pointer' : 'default',
                    color: input.trim() && !loading ? '#1a1a1a' : 'rgba(255,255,255,0.2)',
                    fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>↑</button>
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: 6, fontSize: 11, color: 'rgba(255,255,255,0.15)' }}>
                Enter to send · Shift+Enter for new line
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

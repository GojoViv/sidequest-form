'use client'
import { useState, CSSProperties } from 'react'

const C = {
  bg: '#F3EDE3',
  surface: '#EDE6D8',
  border: '#D4C8B4',
  text: '#1A1814',
  muted: '#8A7A68',
  bronze: '#9A7B4F',
  dark: '#1C1710',
  white: '#FAF7F2',
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: '100vh',
    backgroundColor: C.bg,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px 80px',
  },
  container: {
    width: '100%',
    maxWidth: '480px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  logo: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: '13px',
    letterSpacing: '0.2em',
    color: C.bronze,
    textTransform: 'uppercase' as const,
    fontWeight: 400,
    margin: 0,
  },
  subtitle: {
    fontSize: '13px',
    color: C.muted,
    marginTop: '6px',
    letterSpacing: '0.05em',
    margin: '6px 0 0 0',
  },
  banner: {
    backgroundColor: C.surface,
    borderLeft: `3px solid ${C.bronze}`,
    padding: '12px 16px',
    borderRadius: '4px',
    marginBottom: '28px',
    fontSize: '12.5px',
    color: C.muted,
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: 500,
    color: C.muted,
    letterSpacing: '0.06em',
    textTransform: 'uppercase' as const,
  },
  pillGroup: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap' as const,
  },
  successBox: {
    textAlign: 'center' as const,
    padding: '48px 24px',
    backgroundColor: C.surface,
    borderRadius: '12px',
    border: `1px solid ${C.border}`,
  },
  successTitle: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: '22px',
    color: C.bronze,
    marginBottom: '12px',
    fontWeight: 400,
    margin: '0 0 12px 0',
  },
  successSub: {
    fontSize: '14px',
    color: C.muted,
    lineHeight: '1.6',
    margin: 0,
  },
}

export default function SideQuestForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    batch: '',
    commitment: '',
    intent: '',
  })
  const [agreedToTnC, setAgreedToTnC] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [focused, setFocused] = useState<string | null>(null)

  const inputStyle = (field: string): CSSProperties => ({
    width: '100%',
    padding: '13px 14px',
    backgroundColor: C.white,
    border: `1px solid ${focused === field ? C.bronze : C.border}`,
    borderRadius: '6px',
    fontSize: '15px',
    color: C.text,
    outline: 'none',
    boxSizing: 'border-box' as const,
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  })

  const textareaStyle = (field: string): CSSProperties => ({
    width: '100%',
    padding: '13px 14px',
    backgroundColor: C.white,
    border: `1px solid ${focused === field ? C.bronze : C.border}`,
    borderRadius: '6px',
    fontSize: '15px',
    color: C.text,
    outline: 'none',
    boxSizing: 'border-box' as const,
    fontFamily: 'inherit',
    resize: 'vertical' as const,
    minHeight: '90px',
    transition: 'border-color 0.15s',
  })

  const pillStyle = (selected: boolean): CSSProperties => ({
    padding: '10px 18px',
    border: `1.5px solid ${selected ? C.bronze : C.border}`,
    borderRadius: '100px',
    backgroundColor: selected ? C.bronze : C.white,
    color: selected ? C.white : C.text,
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.15s',
    userSelect: 'none',
    fontFamily: 'inherit',
    letterSpacing: selected ? '0.01em' : '0',
  })

  const submitBtnStyle = (disabled: boolean): CSSProperties => ({
    width: '100%',
    padding: '15px',
    backgroundColor: disabled ? C.muted : C.bronze,
    color: C.white,
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    letterSpacing: '0.04em',
    transition: 'background-color 0.15s',
    fontFamily: 'inherit',
    marginTop: '4px',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <p style={styles.logo}>The Side Quest</p>
          <p style={styles.subtitle}>Bali · May 2026</p>
        </div>

        {submitted ? (
          <div style={styles.successBox}>
            <p style={styles.successTitle}>✦ You&rsquo;re in. Watch your inbox.</p>
            <p style={styles.successSub}>We&rsquo;ll be in touch with details soon.</p>
          </div>
        ) : (
          <>
            {/* Banner */}
            <div style={styles.banner}>
              Limited early bird spots. Payment links will be shared after sign-up.
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Full Name */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  style={inputStyle('name')}
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Email Address *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  style={inputStyle('email')}
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Phone Number *</label>
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  onFocus={() => setFocused('phone')}
                  onBlur={() => setFocused(null)}
                  style={inputStyle('phone')}
                  placeholder="WhatsApp preferred"
                />
              </div>

              {/* Batch */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Select your preferred batch *</label>
                <div style={styles.pillGroup}>
                  {['May 9 – 17', 'May 17 – 25'].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, batch: opt })}
                      style={pillStyle(form.batch === opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Commitment */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Are you planning to secure your spot if selected? *</label>
                <div style={styles.pillGroup}>
                  {['Yes', 'Need more information'].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, commitment: opt })}
                      style={pillStyle(form.commitment === opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intent */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>What are you most excited to experience in Bali?</label>
                <textarea
                  value={form.intent}
                  onChange={e => setForm({ ...form, intent: e.target.value })}
                  onFocus={() => setFocused('intent')}
                  onBlur={() => setFocused(null)}
                  style={textareaStyle('intent')}
                  placeholder="Share what draws you to this experience..."
                  rows={3}
                />
              </div>

              {/* T&C Checkbox */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <input
                  type="checkbox"
                  id="tnc"
                  required
                  checked={agreedToTnC}
                  onChange={e => setAgreedToTnC(e.target.checked)}
                  style={{ marginTop: '3px', accentColor: C.bronze, width: '15px', height: '15px', cursor: 'pointer', flexShrink: 0 }}
                />
                <label htmlFor="tnc" style={{ fontSize: '13px', color: C.muted, lineHeight: '1.5', cursor: 'pointer' }}>
                  I have read and agree to the{' '}
                  <a
                    href="https://sidequest-bali-v1.vercel.app/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: C.bronze, textDecoration: 'underline' }}
                  >
                    Terms & Conditions
                  </a>
                  , including the no-refund policy.
                </label>
              </div>

              {error && (
                <p style={{ color: '#c0392b', fontSize: '13px', margin: 0 }}>{error}</p>
              )}

              <button
                type="submit"
                disabled={loading || !form.batch || !form.commitment || !agreedToTnC}
                style={submitBtnStyle(loading || !form.batch || !form.commitment || !agreedToTnC)}
              >
                {loading ? 'Submitting...' : 'Sign up'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

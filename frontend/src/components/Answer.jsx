import { useState } from 'react'

export default function Answer({ text }) {
  const [label, setLabel] = useState('Copy answer')
  if (!text) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('Copied')
    } catch {
      setLabel('Copy failed')
    }
  }

  return (
    <div className="answer">
      <div className="answer__label">Answer</div>
      <div className="answer__text">{text}</div>
      <button type="button" className="btn btn--primary" style={{ marginTop: 12 }} onClick={copy}>
        {label}
      </button>
    </div>
  )
}

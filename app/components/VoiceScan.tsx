'use client'

import { useState } from 'react'

export default function VoiceScan() {
  const [charmScore, setCharmScore] = useState(0)
  const [toneWidth, setToneWidth] = useState(0)
  const [clarityWidth, setClarityWidth] = useState(0)
  const [confidenceWidth, setConfidenceWidth] = useState(0)

  const triggerVoiceScan = () => {
    setCharmScore(0)
    setToneWidth(0)
    setClarityWidth(0)
    setConfidenceWidth(0)

    // Animate score
    let current = 0
    const scoreInterval = setInterval(() => {
      current += 1.3
      if (current >= 78) {
        setCharmScore(78)
        clearInterval(scoreInterval)
      } else {
        setCharmScore(Math.round(current))
      }
    }, 16)

    // Animate tone
    setTimeout(() => {
      let tone = 0
      const toneInterval = setInterval(() => {
        tone += 1.13
        if (tone >= 85) {
          setToneWidth(85)
          clearInterval(toneInterval)
        } else {
          setToneWidth(tone)
        }
      }, 16)
    }, 100)

    // Animate clarity
    setTimeout(() => {
      let clarity = 0
      const clarityInterval = setInterval(() => {
        clarity += 0.95
        if (clarity >= 72) {
          setClarityWidth(72)
          clearInterval(clarityInterval)
        } else {
          setClarityWidth(clarity)
        }
      }, 16)
    }, 300)

    // Animate confidence
    setTimeout(() => {
      let confidence = 0
      const confidenceInterval = setInterval(() => {
        confidence += 1.06
        if (confidence >= 80) {
          setConfidenceWidth(80)
          clearInterval(confidenceInterval)
        } else {
          setConfidenceWidth(confidence)
        }
      }, 16)
    }, 500)
  }

  return (
    <section id="voicescan" className="voicescan">
      <div className="container">
        <div className="voicescan-content">
          <div className="voicescan-text">
            <h2 className="section-title">VoiceScan™: Know Your Voice</h2>
            <p>Our proprietary VoiceScan™ technology analyzes your voice across multiple dimensions:</p>
            <ul className="voicescan-features">
              <li><strong>Tone Clarity:</strong> How clear and resonant your voice is</li>
              <li><strong>Pace & Rhythm:</strong> Your speaking speed and natural cadence</li>
              <li><strong>Emotional Resonance:</strong> The feeling your voice conveys</li>
              <li><strong>Confidence Index:</strong> Measured by vocal stability and presence</li>
              <li><strong>Charm Score:</strong> Your unique voice personality</li>
            </ul>
            <button className="secondary-button" onClick={triggerVoiceScan}>Get Your VoiceScan™ Analysis</button>
          </div>
          <div className="voicescan-visual">
            <div className="score-display">
              <div className="score-box">
                <div className="score-label">Your Charm Score</div>
                <div className="score-number">{charmScore}</div>
                <div className="score-unit">/100</div>
              </div>
              <div className="score-details">
                <div className="detail-bar">
                  <span>Tone</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${toneWidth}%` }}></div>
                  </div>
                </div>
                <div className="detail-bar">
                  <span>Clarity</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${clarityWidth}%` }}></div>
                  </div>
                </div>
                <div className="detail-bar">
                  <span>Confidence</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${confidenceWidth}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

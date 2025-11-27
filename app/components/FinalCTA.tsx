'use client'

export default function FinalCTA() {
  const startVoiceScan = () => {
    const element = document.getElementById('voicescan')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="final-cta">
      <div className="container">
        <h2>Ready to Transform Your Voice?</h2>
        <p>Start your VoiceScan™ today and discover your vocal potential in minutes.</p>
        <button className="cta-button large" onClick={startVoiceScan}>Start Your VoiceScan™ Now</button>
        <p className="cta-subtext">No credit card required. First analysis is completely free.</p>
      </div>
    </section>
  )
}

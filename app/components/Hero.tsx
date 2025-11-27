'use client'

export default function Hero() {
  const scrollToVoiceScan = () => {
    const element = document.getElementById('voicescan')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Elegance you can hear.</h1>
        <p className="hero-subtitle">Transform your voice with our premium AI-powered training platform designed exclusively for women who want to communicate with confidence, charm, and authenticity.</p>
        <button className="cta-button" onClick={scrollToVoiceScan}>Start Your VoiceScan™</button>
      </div>
      <div className="hero-accent"></div>
    </section>
  )
}

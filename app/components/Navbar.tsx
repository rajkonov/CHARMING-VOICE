'use client'

export default function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">CharmingVoice.ai</div>
        <ul className="nav-links">
          <li><a href="#voicescan" onClick={() => scrollToSection('voicescan')}>VoiceScan™</a></li>
          <li><a href="#training" onClick={() => scrollToSection('training')}>Training</a></li>
          <li><a href="#coach" onClick={() => scrollToSection('coach')}>AI Coach</a></li>
          <li><a href="#pricing" onClick={() => scrollToSection('pricing')}>Pricing</a></li>
          <li><a href="#before-after" onClick={() => scrollToSection('before-after')}>Hear the Difference</a></li>
        </ul>
      </div>
    </nav>
  )
}

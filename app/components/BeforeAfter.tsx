'use client'

export default function BeforeAfter() {
  const samples = [
    {
      name: 'Sarah\'s Journey',
      role: 'Corporate Professional',
      quote: 'I gained clarity and confidence. My voice now matches my expertise.'
    },
    {
      name: 'Emma\'s Transformation',
      role: 'Sales & Communications',
      quote: 'People take me more seriously now. My voice is powerful yet approachable.'
    },
    {
      name: 'Maya\'s Success',
      role: 'Executive Leadership',
      quote: 'Presence. Authority. Warmth. I finally sound like the leader I am.'
    }
  ]

  const playSample = () => {
    // Simulated audio playback
    console.log('Playing audio sample')
  }

  return (
    <section id="before-after" className="before-after">
      <div className="container">
        <h2 className="section-title">Hear the Difference</h2>
        <p className="section-subtitle">Real transformations in real voice</p>
        <div className="samples-grid">
          {samples.map((sample, index) => (
            <div key={index} className="sample-card">
              <h3>{sample.name}</h3>
              <p className="sample-subtitle">{sample.role}</p>
              <div className="audio-container">
                <div className="audio-player">
                  <button className="play-button" onClick={playSample}>▶</button>
                  <div className="audio-label">Before</div>
                </div>
                <span className="arrow">→</span>
                <div className="audio-player">
                  <button className="play-button" onClick={playSample}>▶</button>
                  <div className="audio-label">After</div>
                </div>
              </div>
              <p className="sample-text">{sample.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

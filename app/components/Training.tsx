export default function Training() {
  const trainings = [
    {
      icon: '🎵',
      title: 'Tone Mastery',
      description: 'Learn to control vocal warmth, depth, and resonance. Master the micro-expressions of your voice that convey confidence and grace.'
    },
    {
      icon: '📚',
      title: 'Vocabulary & Articulation',
      description: 'Expand your expressive vocabulary and perfect your articulation. Speak with precision and elegance in every conversation.'
    },
    {
      icon: '✨',
      title: 'Charm & Personality',
      description: 'Develop your unique vocal personality. Learn the subtle techniques that make conversations memorable and engaging.'
    },
    {
      icon: '💨',
      title: 'Breathwork & Support',
      description: 'Master breath control for powerful, steady speech. Breathing is the foundation of every beautiful voice.'
    }
  ]

  return (
    <section id="training" className="training">
      <div className="container">
        <h2 className="section-title">Daily 5-Minute Training</h2>
        <p className="section-subtitle">Master the essentials of elegant communication</p>
        <div className="training-grid">
          {trainings.map((training, index) => (
            <div key={index} className="training-card">
              <div className="training-icon">{training.icon}</div>
              <h3>{training.title}</h3>
              <p>{training.description}</p>
              <span className="lesson-time">5 min</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

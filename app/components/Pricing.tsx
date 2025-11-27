'use client'

export default function Pricing() {
  const plans = [
    {
      name: 'Essential',
      price: '€19',
      description: 'Perfect for getting started',
      featured: false,
      features: [
        'Daily 5-minute training sessions',
        'Basic VoiceScan™ analysis',
        'Access to all 4 training modules',
        'Mobile app access',
        'Vivienne AI Coach',
        'Personalized feedback'
      ]
    },
    {
      name: 'Premium',
      price: '€49',
      description: 'Best for serious learners',
      featured: true,
      features: [
        'Daily 5-minute training sessions',
        'Advanced VoiceScan™ analysis',
        'Access to all 4 training modules',
        'Mobile app access',
        'Vivienne AI Coach (limited)',
        'Weekly personalized feedback'
      ]
    },
    {
      name: 'Elite',
      price: '€99',
      description: 'For voice excellence',
      featured: false,
      features: [
        'Daily 5-minute training sessions',
        'Elite VoiceScan™ analysis',
        'Access to all 4 training modules',
        'Mobile app access',
        'Vivienne AI Coach (24/7)',
        'Daily personalized feedback'
      ]
    }
  ]

  const selectPlan = (planName: string) => {
    console.log(`Selected: ${planName} plan`)
  }

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">Choose the plan that fits your goals</p>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="featured-badge">MOST POPULAR</div>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <div className="pricing-amount">{plan.price}<span className="pricing-period">/month</span></div>
              </div>
              <p className="pricing-description">{plan.description}</p>
              <ul className="pricing-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button 
                className={`pricing-button ${plan.featured ? 'primary' : ''}`}
                onClick={() => selectPlan(plan.name)}
              >
                Start Free Trial
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

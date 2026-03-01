import React from 'react'

const RadialGradientBackground = ({ variant = "hero" }) => {
  
  const variants = {
    hero: (
      <>
        {/* Primary green radial glow - top left */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 20% 30%, rgba(34,197,94,0.15) 0%, transparent 70%)',
          }}
        />
        {/* Secondary green radial glow - bottom right */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 50% 40% at 80% 80%, rgba(34,197,94,0.08) 0%, transparent 70%)',
          }}
        />
        {/* Subtle center glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(34,197,94,0.05) 0%, transparent 70%)',
          }}
        />
      </>
    ),
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {variants[variant] || variants.hero}
    </div>
  )
}

export default RadialGradientBackground
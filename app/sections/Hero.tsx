'use client'
import { useEffect, useRef, useState } from 'react'

const roles = ['DevOps Engineer', 'Cloud Architect', 'GitOps Practitioner', 'CI/CD Specialist', 'Infrastructure Engineer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = roles[roleIndex]
    if (!deleting && displayed.length < current.length) {
      timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((roleIndex + 1) % roles.length)
    }
    return () => { if (timeout.current) clearTimeout(timeout.current) }
  }, [displayed, deleting, roleIndex])

  return (
    <section
      id="about"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 2rem',
      }}
      className="grid-bg"
    >
      {/* Background orbs */}
      <div className="orb" style={{
        width: '500px', height: '500px', top: '-100px', right: '-100px',
        background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)',
        animationDuration: '15s',
      }} />
      <div className="orb" style={{
        width: '400px', height: '400px', bottom: '50px', left: '-80px',
        background: 'radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)',
        animationDuration: '20s', animationDelay: '-5s',
      }} />
      <div className="orb" style={{
        width: '300px', height: '300px', bottom: '150px', right: '20%',
        background: 'radial-gradient(circle, rgba(74,222,128,0.08) 0%, transparent 70%)',
        animationDuration: '18s', animationDelay: '-10s',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', paddingTop: '80px' }}>
        {/* Status badge */}
        <div className="animate-fade-up delay-100" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.25)',
          borderRadius: '100px', padding: '5px 16px', marginBottom: '2rem',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'block',
            boxShadow: '0 0 8px var(--green)', animation: 'cursor-blink 2s ease-in-out infinite' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--green)', letterSpacing: '0.1em' }}>
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1 className="animate-fade-up delay-200" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 8vw, 6.5rem)',
          fontWeight: 800,
          lineHeight: 1.0,
          marginBottom: '1rem',
          letterSpacing: '-0.02em',
        }}>
          Harshana<br />
          <span className="text-gradient-cyan">Jayathissa</span>
        </h1>

        {/* Typewriter role */}
        <div className="animate-fade-up delay-300" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
          color: 'var(--muted)',
          marginBottom: '1.5rem',
          minHeight: '2rem',
        }}>
          <span style={{ color: 'var(--violet)' }}>$ </span>
          <span style={{ color: 'var(--text)' }}>{displayed}</span>
          <span className="cursor-blink" style={{ color: 'var(--cyan)', borderLeft: '2px solid var(--cyan)', marginLeft: '2px' }}>&nbsp;</span>
        </div>

        {/* Bio */}
        <p className="animate-fade-up delay-400" style={{
          maxWidth: '560px',
          color: 'var(--muted)',
          fontSize: '1.05rem',
          lineHeight: 1.8,
          marginBottom: '2.5rem',
          fontFamily: 'var(--font-body)',
        }}>
          Consultant Intern DevOps Engineer building resilient cloud-native infrastructure.
          Passionate about GitOps, Kubernetes, and automating everything from code to production.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-up delay-500" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
          <a href="#projects" style={{
            padding: '12px 28px',
            background: 'linear-gradient(135deg, var(--cyan), var(--violet))',
            color: '#080c14',
            borderRadius: '8px',
            fontWeight: 700,
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 30px rgba(34,211,238,0.3)',
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
          >
            View Projects →
          </a>
          <a href="#experience" style={{
            padding: '12px 28px',
            background: 'transparent',
            color: 'var(--text)',
            borderRadius: '8px',
            fontWeight: 600,
            fontFamily: 'var(--font-display)',
            fontSize: '0.9rem',
            textDecoration: 'none',
            border: '1px solid var(--border)',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--violet)'
              e.currentTarget.style.color = 'var(--violet)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text)'
            }}
          >
            My Journey
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-up delay-600" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1.5rem', maxWidth: '600px',
        }}>
          {[
            { num: '1+', label: 'Year Learning', color: 'var(--cyan)' },
            { num: '5+', label: 'Tools Mastered', color: 'var(--violet)' },
            { num: '3+', label: 'Live Projects', color: 'var(--green)' },
            { num: '∞', label: 'Commits Made', color: 'var(--orange)' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.2rem',
                fontWeight: 800,
                color: stat.color,
                lineHeight: 1,
                marginBottom: '4px',
              }}>{stat.num}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>scroll</div>
        <div style={{
          width: '1px', height: '60px',
          background: 'linear-gradient(to bottom, var(--violet), transparent)',
          animation: 'fadeUp 1.5s ease-in-out infinite alternate',
        }} />
      </div>
    </section>
  )
}

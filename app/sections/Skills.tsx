'use client'
import { useEffect, useRef, useState } from 'react'

const skillGroups = [
  {
    category: 'Container & Orchestration',
    color: 'var(--cyan)',
    icon: '⎈',
    skills: [
      { name: 'Kubernetes (k3s)', level: 82 },
      { name: 'Docker', level: 88 },
      { name: 'ArgoCD', level: 78 },
      { name: 'Kustomize', level: 75 },
    ],
  },
  {
    category: 'CI/CD & Automation',
    color: 'var(--violet)',
    icon: '⚙',
    skills: [
      { name: 'Jenkins', level: 80 },
      { name: 'GitHub Actions', level: 72 },
      { name: 'Bitbucket Pipelines', level: 68 },
      { name: 'GitOps Workflows', level: 80 },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    color: 'var(--green)',
    icon: '☁',
    skills: [
      { name: 'AWS EC2 / S3', level: 75 },
      { name: 'Hetzner VPS', level: 70 },
      { name: 'Terraform (learning)', level: 45 },
      { name: 'Nginx / Ingress', level: 72 },
    ],
  },
  {
    category: 'Dev & Scripting',
    color: 'var(--orange)',
    icon: '</> ',
    skills: [
      { name: 'Bash / Shell', level: 78 },
      { name: 'Linux (Ubuntu/AMZN)', level: 82 },
      { name: 'Java / Spring Boot', level: 60 },
      { name: 'TypeScript / Angular', level: 55 },
    ],
  },
]

const toolBadges = [
  'Docker', 'Kubernetes', 'ArgoCD', 'Jenkins', 'Kustomize', 'Helm',
  'Git', 'GitHub', 'Bitbucket', 'AWS', 'Hetzner', 'k3s',
  'Nginx', 'Cert-Manager', 'Sealed Secrets', 'PostgreSQL',
  'Linux', 'Bash', 'Spring Boot', 'Termius',
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setAnimated(true); observer.disconnect() }
    }, { threshold: 0.15 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Section header */}
      <div style={{ marginBottom: '4rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--violet)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          02 // Skills & Tools
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.1 }}>
          What I Work With
        </h2>
        <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--cyan), var(--violet))', marginTop: '1rem', borderRadius: '2px' }} />
      </div>

      {/* Skill bars grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        {skillGroups.map(group => (
          <div key={group.category} className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.75rem' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '10px',
                background: `${group.color}15`,
                border: `1px solid ${group.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', color: group.color,
              }}>{group.icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem' }}>{group.category}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {group.skills.map(skill => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text)' }}>{skill.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: group.color }}>{skill.level}%</span>
                  </div>
                  <div style={{ height: '5px', background: 'rgba(255,255,255,0.06)', borderRadius: '100px', overflow: 'hidden' }}>
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: animated ? `${skill.level}%` : '0%',
                        background: `linear-gradient(90deg, ${group.color}, ${group.color}80)`,
                        boxShadow: `0 0 10px ${group.color}60`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tool badges */}
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
          // Tech Stack
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          {toolBadges.map((tool, i) => (
            <span
              key={tool}
              className="tag"
              style={{
                background: `hsla(${(i * 37) % 360}, 70%, 60%, 0.08)`,
                border: `1px solid hsla(${(i * 37) % 360}, 70%, 60%, 0.2)`,
                color: `hsla(${(i * 37) % 360}, 80%, 70%, 1)`,
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

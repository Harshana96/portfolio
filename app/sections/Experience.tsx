'use client'

const experiences = [
  {
    role: 'Consultant Intern DevOps Engineer',
    company: 'Consulting Firm',
    period: '2024 — Present',
    color: 'var(--cyan)',
    current: true,
    description: 'Hands-on DevOps infrastructure work in a contractual/trainee capacity. Building and managing cloud-native CI/CD pipelines, Kubernetes clusters, and GitOps workflows for real production systems.',
    achievements: [
      'Designed and implemented multi-environment CI/CD pipeline for SureCore project',
      'Set up k3s Kubernetes clusters on AWS EC2 and Hetzner VPS',
      'Built GitOps workflows with ArgoCD, Kustomize overlays (dev/QA/prod)',
      'Configured Jenkins Multibranch Pipelines with Docker build automation',
      'Implemented SSH hardening, bastion host setup, and kubeconfig management',
      'Integrated Cert-Manager + Let\'s Encrypt for automatic TLS on Kubernetes',
    ],
  },
  {
    role: 'DevOps Self-Study & Foundations',
    company: 'Independent Learning',
    period: '2023 — 2024',
    color: 'var(--violet)',
    current: false,
    description: 'Deep dive into cloud computing fundamentals, Linux administration, containerization, and orchestration from first principles. Built personal lab environments to validate learning.',
    achievements: [
      'Mastered Docker containerization and image lifecycle management',
      'Learned Kubernetes fundamentals: pods, deployments, services, ingress',
      'Studied AWS EC2, S3, IAM, VPC concepts and provisioned real instances',
      'Built CI/CD architecture diagrams and documented pipeline designs',
      'Explored cloud storage pricing across AWS, Cloudflare, GCP, DigitalOcean',
      'Researched PostHog self-hosting on cloud infrastructure',
    ],
  },
  {
    role: 'Technology Exploration',
    company: 'Academic & Personal Projects',
    period: '2022 — 2023',
    color: 'var(--green)',
    current: false,
    description: 'Explored software development concepts, cloud fundamentals, and began building a foundation in programming and system design.',
    achievements: [
      'Learned foundational cloud concepts: IaaS, PaaS, SaaS, CDN, SLAs',
      'Introduced to Java and Spring Boot for backend development',
      'Explored frontend development with TypeScript and Angular',
      'Started version control with Git and collaborative workflows',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--green)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            04 // Experience
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.1 }}>
            My Journey
          </h2>
          <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--green), var(--cyan))', marginTop: '1rem', borderRadius: '2px' }} />
        </div>

        {/* Timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left: Timeline */}
          <div style={{ position: 'relative' }}>
            {experiences.map((exp, i) => (
              <div key={exp.role} style={{ position: 'relative', paddingLeft: '48px', marginBottom: i < experiences.length - 1 ? '3rem' : 0 }}>
                {/* Vertical line */}
                {i < experiences.length - 1 && (
                  <div style={{
                    position: 'absolute', left: '19px', top: '40px', bottom: '-3rem',
                    width: '1px',
                    background: `linear-gradient(to bottom, ${exp.color}60, transparent)`,
                  }} />
                )}

                {/* Dot */}
                <div style={{
                  position: 'absolute', left: 0, top: '8px',
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: `${exp.color}15`,
                  border: `2px solid ${exp.color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 0 16px ${exp.color}40`,
                }}>
                  {exp.current && (
                    <div style={{
                      width: '10px', height: '10px', borderRadius: '50%',
                      background: exp.color,
                      animation: 'cursor-blink 2s ease-in-out infinite',
                    }} />
                  )}
                  {!exp.current && (
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: `${exp.color}60` }} />
                  )}
                </div>

                {/* Content */}
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: exp.color, letterSpacing: '0.1em', marginBottom: '4px' }}>
                    {exp.period}
                    {exp.current && <span style={{ marginLeft: '8px', background: `${exp.color}15`, border: `1px solid ${exp.color}30`, padding: '1px 8px', borderRadius: '100px', fontSize: '0.6rem' }}>Current</span>}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, marginBottom: '2px' }}>{exp.role}</h3>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>{exp.company}</div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Active experience detail card */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <div className="card" style={{ padding: '2rem', borderColor: 'rgba(34,211,238,0.2)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--cyan)', letterSpacing: '0.1em', marginBottom: '1.25rem', textTransform: 'uppercase' }}>
                // Current Role Highlights
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {experiences[0].achievements.map((achievement, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{
                      minWidth: '22px', height: '22px', borderRadius: '6px',
                      background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--cyan)',
                      marginTop: '1px',
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6 }}>{achievement}</span>
                  </div>
                ))}
              </div>

              {/* Bottom skills row */}
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                  CORE TOOLS USED
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {['Kubernetes', 'ArgoCD', 'Jenkins', 'Docker', 'AWS', 'Kustomize', 'Bash'].map(t => (
                    <span key={t} style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                      padding: '3px 10px', borderRadius: '4px',
                      background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.15)',
                      color: 'var(--cyan)',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

const projects = [
  {
    title: 'springboot-gitops',
    description: 'Full GitOps pipeline deploying a Spring Boot app to k3s on AWS EC2. Features ArgoCD with Kustomize overlays for dev/QA environments, PostgreSQL integration via env overrides, and automated sync policies.',
    tags: ['Kubernetes', 'ArgoCD', 'Kustomize', 'Spring Boot', 'AWS EC2', 'PostgreSQL', 'GitOps'],
    color: 'var(--cyan)',
    icon: '⎈',
    status: 'Live',
    statusColor: 'var(--green)',
    github: 'https://github.com/harshana',
    highlights: ['k3s cluster on AWS EC2', 'Dev & QA Kustomize overlays', 'ArgoCD auto-sync'],
  },
  {
    title: 'SureCore CI/CD Pipeline',
    description: 'Enterprise-grade CI/CD pipeline for a full-stack application. Bitbucket → Jenkins → Docker → ArgoCD → Kubernetes with RBAC, Sealed Secrets, multi-environment Kustomize, and a two-repo GitOps structure.',
    tags: ['Jenkins', 'Docker', 'ArgoCD', 'Kubernetes', 'Kustomize', 'Sealed Secrets', 'Bitbucket'],
    color: 'var(--violet)',
    icon: '⚙',
    status: 'In Progress',
    statusColor: 'var(--orange)',
    github: 'https://github.com/harshana',
    highlights: ['Multi-env: dev/QA/prod', 'Jenkins Multibranch Pipeline', 'Sealed Secrets RBAC'],
  },
  {
    title: 'Hetzner K8s Cluster',
    description: 'Production-ready Kubernetes cluster on Hetzner VPS using k3s with 3 namespaces, Nginx Ingress with nip.io hostnames, Calico networking, Cert-Manager with Let\'s Encrypt TLS, and Jenkins CI integration.',
    tags: ['k3s', 'Hetzner', 'Nginx Ingress', 'Cert-Manager', 'Calico', 'Let\'s Encrypt'],
    color: 'var(--green)',
    icon: '☁',
    status: 'Live',
    statusColor: 'var(--green)',
    github: 'https://github.com/harshana',
    highlights: ['Auto TLS via Cert-Manager', 'Calico CNI networking', '3-namespace isolation'],
  },
  {
    title: 'Cloud Storage Cost Analyzer',
    description: 'Comparative analysis tool documenting pricing across AWS S3, Cloudflare R2, GCP, DigitalOcean Spaces, Akamai, and OVHcloud. Produced styled HTML + Word doc reports with Cloudflare R2 as primary recommendation.',
    tags: ['AWS S3', 'Cloudflare R2', 'GCP', 'Research', 'Documentation'],
    color: 'var(--orange)',
    icon: '📊',
    status: 'Completed',
    statusColor: 'var(--cyan)',
    github: 'https://github.com/harshana',
    highlights: ['6 providers compared', 'Cost-optimized for backups', 'R2 zero egress winner'],
  },
  {
    title: 'Multi-Server DevOps Infra',
    description: 'Architected and deployed a multi-server infrastructure spanning AWS EC2 + Hetzner VPS. Roles include Jenkins CI, jump host/bastion, and separate dev/QA and production K8s clusters with SSH hardening.',
    tags: ['AWS', 'Hetzner', 'SSH', 'Bastion Host', 'Jenkins', 'kubeconfig'],
    color: 'var(--cyan)',
    icon: '🖥',
    status: 'Live',
    statusColor: 'var(--green)',
    github: 'https://github.com/harshana',
    highlights: ['SSH-hardened bastion', 'Multi-kubeconfig management', 'Separated CI/CD nodes'],
  },
  {
    title: 'Angular 8 CI/CD Integration',
    description: 'Diagnosed and resolved Angular 8 frontend build issues — TypeScript target incompatibilities, legacy webpack/node mismatches. Set up Node 14 via nvm-windows and integrated into Jenkins build pipeline.',
    tags: ['Angular', 'TypeScript', 'Node.js', 'nvm', 'Jenkins', 'Frontend CI'],
    color: 'var(--violet)',
    icon: '⚡',
    status: 'Completed',
    statusColor: 'var(--cyan)',
    github: 'https://github.com/harshana',
    highlights: ['Legacy TS compatibility fix', 'nvm-windows Node 14', 'Jenkins build integrated'],
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem', background: 'rgba(13,20,36,0.4)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            03 // Projects
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.1 }}>
            Things I've Built
          </h2>
          <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--violet), var(--cyan))', marginTop: '1rem', borderRadius: '2px' }} />
        </div>

        {/* Projects grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: '1.5rem' }}>
          {projects.map(project => (
            <div
              key={project.title}
              className="card"
              style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

              {/* Header row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{
                  width: '42px', height: '42px', borderRadius: '10px',
                  background: `${project.color}12`,
                  border: `1px solid ${project.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  {project.icon}
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.1em',
                  padding: '3px 10px',
                  borderRadius: '100px',
                  background: `${project.statusColor}12`,
                  border: `1px solid ${project.statusColor}30`,
                  color: project.statusColor,
                }}>
                  ● {project.status}
                </span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontWeight: 700,
                color: 'var(--text)',
                lineHeight: 1.3,
              }}>
                {project.title}
              </h3>

              {/* Description */}
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.7, flex: 1 }}>
                {project.description}
              </p>

              {/* Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {project.highlights.map(h => (
                  <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: project.color, fontSize: '0.7rem' }}>▸</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--muted)' }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6rem',
                      letterSpacing: '0.05em',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* GitHub link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                  color: project.color, textDecoration: 'none',
                  transition: 'gap 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.gap = '10px')}
                onMouseLeave={e => (e.currentTarget.style.gap = '6px')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

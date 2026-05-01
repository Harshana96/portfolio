'use client'

const articles = [
  {
    title: 'GitOps with ArgoCD & Kustomize: A Practical Guide',
    excerpt: 'How I set up a two-repo GitOps structure with Kustomize overlays for dev, QA, and prod environments — lessons learned from building it in production.',
    date: 'March 2025',
    readTime: '8 min read',
    tags: ['GitOps', 'ArgoCD', 'Kustomize'],
    color: 'var(--cyan)',
    emoji: '⎈',
    draft: false,
  },
  {
    title: 'k3s on AWS EC2: From Zero to Kubernetes Cluster',
    excerpt: 'A step-by-step walkthrough of setting up a lightweight k3s cluster on a t3.medium EC2 instance — including the RAM pitfalls and how to avoid them.',
    date: 'February 2025',
    readTime: '10 min read',
    tags: ['Kubernetes', 'AWS', 'k3s'],
    color: 'var(--violet)',
    emoji: '☁',
    draft: false,
  },
  {
    title: 'Jenkins Multibranch Pipelines: Real CI/CD for Teams',
    excerpt: 'Mapping Git branches to environments with Jenkins Multibranch — feature/* to dev, release/* to QA, and tags to prod with automated + manual sync strategies.',
    date: 'January 2025',
    readTime: '7 min read',
    tags: ['Jenkins', 'CI/CD', 'DevOps'],
    color: 'var(--green)',
    emoji: '⚙',
    draft: false,
  },
  {
    title: 'Cloud Storage Showdown: S3 vs R2 vs DigitalOcean',
    excerpt: 'I compared 6 cloud object storage providers for backup workloads. Cloudflare R2 won — zero egress fees make it unbeatable. Here\'s the full breakdown.',
    date: 'December 2024',
    readTime: '6 min read',
    tags: ['Cloud', 'AWS S3', 'Cloudflare R2'],
    color: 'var(--orange)',
    emoji: '📦',
    draft: false,
  },
  {
    title: 'Sealed Secrets in Kubernetes: Encrypting the GitOps Way',
    excerpt: 'Managing sensitive config in a public GitOps repo without exposing secrets — using Bitnami Sealed Secrets with ArgoCD and Kustomize.',
    date: 'Coming Soon',
    readTime: '~9 min read',
    tags: ['Security', 'Kubernetes', 'Secrets'],
    color: 'var(--cyan)',
    emoji: '🔐',
    draft: true,
  },
  {
    title: 'Cert-Manager + Let\'s Encrypt on a Single-Node Cluster',
    excerpt: 'The control-plane taint problem that breaks cert-manager on single-node k3s, and exactly how to fix it — including the webhook DNS01 workaround.',
    date: 'Coming Soon',
    readTime: '~5 min read',
    tags: ['TLS', 'Cert-Manager', 'k3s'],
    color: 'var(--violet)',
    emoji: '🔒',
    draft: true,
  },
]

export default function Articles() {
  return (
    <section id="articles" style={{ padding: '6rem 2rem', background: 'rgba(13,20,36,0.4)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--orange)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            05 // Articles
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.1 }}>
            Writing & Thoughts
          </h2>
          <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, var(--orange), var(--violet))', marginTop: '1rem', borderRadius: '2px' }} />
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginTop: '1rem', maxWidth: '480px', lineHeight: 1.7 }}>
            Notes from the trenches — real problems, real solutions, from my DevOps journey.
          </p>
        </div>

        {/* Articles grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {articles.map(article => (
            <article
              key={article.title}
              className="card"
              style={{
                padding: '1.75rem',
                opacity: article.draft ? 0.6 : 1,
                position: 'relative',
                overflow: 'hidden',
                cursor: article.draft ? 'default' : 'pointer',
              }}
            >
              {/* Top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: article.draft
                  ? 'var(--border)'
                  : `linear-gradient(90deg, ${article.color}, transparent)`,
              }} />

              {/* Draft badge */}
              {article.draft && (
                <div style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '2px 8px', borderRadius: '4px',
                  background: 'rgba(100,116,139,0.15)',
                  border: '1px solid rgba(100,116,139,0.3)',
                  color: 'var(--muted)',
                }}>
                  Draft
                </div>
              )}

              {/* Emoji icon */}
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: `${article.color}12`,
                border: `1px solid ${article.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', marginBottom: '1.25rem',
              }}>
                {article.emoji}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 700,
                lineHeight: 1.35,
                marginBottom: '0.75rem',
                color: 'var(--text)',
              }}>
                {article.title}
              </h3>

              {/* Excerpt */}
              <p style={{
                fontSize: '0.83rem',
                color: 'var(--muted)',
                lineHeight: 1.7,
                marginBottom: '1.25rem',
                flex: 1,
              }}>
                {article.excerpt}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                {article.tags.map(tag => (
                  <span key={tag} style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
                    padding: '2px 8px', borderRadius: '4px',
                    background: `${article.color}08`,
                    border: `1px solid ${article.color}20`,
                    color: article.color,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer: date + read time */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                paddingTop: '1rem', borderTop: '1px solid var(--border)',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--muted)' }}>
                  {article.date}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: article.draft ? 'var(--muted)' : article.color }}>
                  {article.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>
            // More articles in progress — follow my journey
          </p>
          <a
            href="https://github.com/harshana"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 24px',
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              borderRadius: '8px',
              textDecoration: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--orange)'
              e.currentTarget.style.color = 'var(--orange)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text)'
            }}
          >
            ★ Follow on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

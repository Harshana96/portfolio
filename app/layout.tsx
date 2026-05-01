import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Harshana Jayathissa | DevOps & Cloud Engineer',
  description: 'Portfolio of Harshana Jayathissa — DevOps Engineer specializing in Kubernetes, CI/CD, Cloud Infrastructure, and GitOps.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="noise">{children}</body>
    </html>
  )
}

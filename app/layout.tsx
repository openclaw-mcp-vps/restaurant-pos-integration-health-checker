import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'POS Integration Health Checker | Monitor Restaurant Systems',
  description: 'Continuously monitors POS integrations with delivery apps, payment processors, and inventory systems. Get alerted before revenue loss happens.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="82dd7acc-c4a4-4ccf-9a90-f79140474e53"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

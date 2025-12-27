import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ComplyMe - Global Compliance Made Simple',
  description: 'Automatically meet global compliance standards for your website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

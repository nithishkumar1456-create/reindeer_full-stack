import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { MSWProvider } from '@/components/providers/msw-provider'
import { Navbar } from '@/components/common/navbar'
import { CustomCursor } from '@/components/common/custom-cursor'
import { FloatingParticles } from '@/components/common/floating-particles'
import { Toaster } from '@/components/ui/sonner'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { FloatingCartButton } from '@/components/cart/floating-cart-button'
import { APP_NAME, APP_DESCRIPTION } from '@/lib/constants'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} - Mindful Eating, Delivered`,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  keywords: [
    'food delivery',
    'healthy food',
    'nutrition tracking',
    'meal delivery',
    'organic food',
  ],
  authors: [{ name: APP_NAME }],
  creator: APP_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: APP_NAME,
    title: `${APP_NAME} - Mindful Eating, Delivered`,
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${APP_NAME} - Mindful Eating, Delivered`,
    description: APP_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e8f5e9' },
    { media: '(prefers-color-scheme: dark)', color: '#0d1f17' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <MSWProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
          >
            {/* Custom Cursor */}
            <CustomCursor />

            {/* Floating Particles Background */}
            <FloatingParticles />

            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main className="min-h-screen pt-16">{children}</main>

            {/* Cart Drawer */}
            <CartDrawer />

            {/* Mobile Floating Cart */}
            <FloatingCartButton />

            {/* Notifications */}
            <Toaster position="bottom-right" />
          </ThemeProvider>
        </MSWProvider>
        <Analytics />
      </body>
    </html>
  )
}

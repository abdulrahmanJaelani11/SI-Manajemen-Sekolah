import React from 'react'
import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './css/globals.css'
import NextTopLoader from 'nextjs-toploader'
import { ThemeProvider } from '@/components/theme-provider'
import ServiceWorkerRegister from '@/app/components/service-worker/ServiceWorkerRegister'
import prisma from '@/lib/prisma'

import DynamicThemeRuntime from '@/components/theme/DynamicThemeRuntime'
import { buildThemeCssVars, DEFAULT_THEME_CONFIG, type ThemeConfig } from '@/lib/theme-palette'

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

export async function generateMetadata(): Promise<Metadata> {
  try {
    const profil = await prisma.sekolahProfil.findFirst()
    const namaSekolah = profil?.namaSekolah || 'Sistem Informasi Manajemen Sekolah Terpadu'
    return {
      title: `${namaSekolah} | Sistem Informasi Sekolah`,
      description: `Portal tata kelola terpadu kesiswaan, finansial kasir SPP 12 bulan, dan publikasi ${namaSekolah}.`,
    }
  } catch {
    return {
      title: 'Sistem Informasi Manajemen Sekolah Terpadu',
      description: 'Portal tata kelola terpadu kesiswaan, finansial kasir SPP 12 bulan, dan CMS publikasi sekolah.',
    }
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let iconUrl = '/favicon.svg'
  let themeConfig: ThemeConfig = { ...DEFAULT_THEME_CONFIG }
  try {
    const profil = await prisma.sekolahProfil.findFirst()
    if (profil?.faviconUrl) {
      iconUrl = profil.faviconUrl
    } else if (profil?.logoUrl) {
      iconUrl = profil.logoUrl
    }
    if (profil) {
      themeConfig = {
        warnaPrimary: profil.warnaPrimary || DEFAULT_THEME_CONFIG.warnaPrimary,
        warnaPrimaryDark: profil.warnaPrimaryDark || DEFAULT_THEME_CONFIG.warnaPrimaryDark,
        warnaAccent: profil.warnaAccent || DEFAULT_THEME_CONFIG.warnaAccent,
        warnaSidebarStart: profil.warnaSidebarStart,
        warnaSidebarEnd: profil.warnaSidebarEnd,
      }
    }
  } catch {
    // Fallback to default favicon and theme
  }

  const themeVars = buildThemeCssVars(themeConfig)

  return (
    <html lang='en' suppressHydrationWarning style={themeVars as React.CSSProperties}>
      <head>
        <link rel='icon' href={iconUrl} />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content={themeVars['--primary-dark']} />
      </head>
      <body className={`${dmSans.className}`}>
        <NextTopLoader
          color={themeVars['--primary']}
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow={`0 0 10px ${themeVars['--primary']},0 0 5px #F59E0B`}
          zIndex={99999}
        />
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange>
          <DynamicThemeRuntime initialTheme={themeConfig} />
          <ServiceWorkerRegister />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

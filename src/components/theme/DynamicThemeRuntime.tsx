'use client'

import React, { useEffect } from 'react'
import { buildThemeCssVars, type ThemeConfig } from '@/lib/theme-palette'

export type { ThemeConfig }

export function applyThemeVariables(theme: ThemeConfig) {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const cssVars = buildThemeCssVars(theme)

  for (const [key, val] of Object.entries(cssVars)) {
    root.style.setProperty(key, val)
  }

  if (cssVars['--primary-dark']) {
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', cssVars['--primary-dark'])
    }
  }
}

export default function DynamicThemeRuntime({ initialTheme }: { initialTheme?: ThemeConfig }) {
  useEffect(() => {
    // 1. Terapkan tema awal dari SSR atau cache localStorage agar instan tanpa kedipan
    if (initialTheme) {
      applyThemeVariables(initialTheme)
      try {
        localStorage.setItem('school_theme_config', JSON.stringify(initialTheme))
      } catch {
        // Abaikan error storage
      }
    } else {
      const cachedTheme = localStorage.getItem('school_theme_config')
      if (cachedTheme) {
        try {
          const parsed = JSON.parse(cachedTheme)
          applyThemeVariables(parsed)
        } catch (e) {
          console.error('Error parsing cached theme:', e)
        }
      }
    }

    // 2. Fetch data terbaru dari database
    const fetchLatestTheme = async () => {
      try {
        const res = await fetch('/api/pengaturan/sekolah', { cache: 'no-store' })
        const json = await res.json()
        if (json.success && json.data) {
          const config: ThemeConfig = {
            warnaPrimary: json.data.warnaPrimary,
            warnaPrimaryDark: json.data.warnaPrimaryDark,
            warnaAccent: json.data.warnaAccent,
            warnaSidebarStart: json.data.warnaSidebarStart,
            warnaSidebarEnd: json.data.warnaSidebarEnd,
          }
          applyThemeVariables(config)
          localStorage.setItem('school_theme_config', JSON.stringify(config))

          // Sinkronkan cache identitas sekolah & title tab
          if (json.data.namaSekolah) {
            localStorage.setItem(
              'school_profile_cache',
              JSON.stringify({
                namaSekolah: json.data.namaSekolah,
                npsn: json.data.npsn || null,
                logoUrl: json.data.logoUrl || null,
              })
            )
            document.title = `${json.data.namaSekolah} | Sistem Informasi Sekolah`
          }
        }
      } catch (err) {
        console.error('Failed to load school theme from server:', err)
      }
    }

    fetchLatestTheme()

    // 3. Listener kustom jika ada update tema secara live dari Pengaturan Sekolah
    const handleThemeUpdate = (e: CustomEvent<ThemeConfig>) => {
      if (e.detail) {
        applyThemeVariables(e.detail)
        try {
          localStorage.setItem('school_theme_config', JSON.stringify(e.detail))
        } catch {
          // Abaikan error storage
        }
      }
    }

    const handleProfileUpdate = (e: CustomEvent<{ namaSekolah?: string; npsn?: string; logoUrl?: string }>) => {
      if (e.detail?.namaSekolah) {
        document.title = `${e.detail.namaSekolah} | Sistem Informasi Sekolah`
      }
    }

    window.addEventListener('school-theme-updated' as any, handleThemeUpdate as any)
    window.addEventListener('school-profile-updated' as any, handleProfileUpdate as any)

    return () => {
      window.removeEventListener('school-theme-updated' as any, handleThemeUpdate as any)
      window.removeEventListener('school-profile-updated' as any, handleProfileUpdate as any)
    }
  }, [initialTheme])

  return null
}

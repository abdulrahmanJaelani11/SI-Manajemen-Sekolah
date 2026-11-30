'use client'

import Header from './layout/header/Header'
import Sidebar from './layout/sidebar/Sidebar'
import { PermissionProvider } from '@/context/PermissionContext'
import { InstitutionProvider } from '@/context/InstitutionContext'
import RouteGuard from '@/components/auth/RouteGuard'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <PermissionProvider>
      <InstitutionProvider>
        <div className='flex w-full min-h-screen bg-slate-100/80 dark:bg-slate-950 transition-colors'>
          <div className='page-wrapper flex w-full min-h-screen bg-slate-100/80 dark:bg-slate-950'>
            {/* Header/sidebar */}
            <div className='xl:block hidden'>
              <Sidebar />
            </div>
            <div className='body-wrapper w-full min-h-screen bg-slate-100/80 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors'>
              {/* Top Header  */}
              <Header />
              {/* Body Content with RBAC Protection */}
              <div className={`container mx-auto px-6 py-30`}>
                <RouteGuard>{children}</RouteGuard>
              </div>
            </div>
          </div>
        </div>
      </InstitutionProvider>
    </PermissionProvider>
  )
}

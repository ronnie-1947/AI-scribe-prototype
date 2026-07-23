import {auth} from '@/auth'
import Navbar from '@/components/navbar'
import SidebarDesktop from '@/components/sidebar/sidebar-desktop'
import {redirect} from 'next/navigation'
import {MediaProvider} from '../providers'
import MadeByFooter from '@/components/common/made-by-footer'

interface ChatLayoutProps {
  children: React.ReactNode
}

export default async function ChatLayout({children}: ChatLayoutProps) {
  const session = await auth()  
  if (!session?.user) {
    redirect('/login')
  }

  return (
    <>
      <Navbar />
      <main className="relative flex h-[calc(100vh_-_theme(spacing.16)_-_theme(spacing.10))] overflow-hidden">
        <SidebarDesktop />
        <MediaProvider>{children}</MediaProvider>
      </main>
      <div className="h-10 border-t flex items-center justify-center">
        <MadeByFooter />
      </div>
    </>
  )
}

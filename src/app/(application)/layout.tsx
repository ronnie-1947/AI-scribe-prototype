import {auth} from '@/auth'
import Navbar from '@/components/navbar'
import SidebarDesktop from '@/components/sidebar/sidebar-desktop'
import {redirect} from 'next/navigation'
import {MediaProvider} from '../providers'
import CallAPI from '@/components/auth/callAPI'

interface ChatLayoutProps {
  children: React.ReactNode
}

export default async function ChatLayout({children}: ChatLayoutProps) {
  const session = await auth()  
  if (!session?.user) {
    redirect('/login')
  }

  const deepgramKey = process.env.DEEPGRAM_API_KEY || ''

  return (
    <>
      <Navbar />
      <main className="relative flex h-[calc(100vh_-_theme(spacing.16))] overflow-hidden">
        <SidebarDesktop />
        <MediaProvider deepgramKey={deepgramKey}>{children}</MediaProvider>
      </main>
    </>
  )
}

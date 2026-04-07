import React from 'react'
import SidebarMobile from '../sidebar/sidebar-mobile'
import SidebarToggle from '../sidebar/sidebar-toggle'
import { ThemeToggle } from '../theme-toggle'
import { Button } from '../ui/button'
import { signOut } from '@/actions/auth'
import { auth } from '@/auth'
import Logo from '../common/logo'
import ClientOnly from '../common/client-only'
import ButtonHardRefresh from '../common/hardrefresh-button'
import { Popover, PopoverContent, PopoverTrigger } from '@nextui-org/popover'
import { Avatar } from '@nextui-org/avatar'
import Link from 'next/link'
import { IconSettings } from '../ui/icons'

interface PageProps {
  noSidebar?: boolean
}

async function Navbar({ noSidebar }: PageProps) {
  const session = await auth()

  return (
    <nav className="sticky z-50 top-0 flex items-center justify-between w-full h-16 px-4 border-b shrink-0 bg-gradient-to-b from-background/10 via-background/50 to-background/80 backdrop-blur-xl">
      <div className="flex flex-row lg:hidden gap-6 items-center">
        {!noSidebar && (
          <>
            <SidebarMobile />
            <span className="text-gray-400">|</span>
          </>
        )}
        <ClientOnly>
          <ButtonHardRefresh className="border-none shadow-none hover:bg-inherit" location={'/'}>
            <Logo width={40} height={40} alt="Scribe Logo" />
          </ButtonHardRefresh>
        </ClientOnly>
      </div>

      <div className="lg:flex flex-row hidden gap-6 items-center lg:w-[250px] xl:w-[270px]">
        {!noSidebar && (
          <>
            <SidebarToggle className="lg:flex" />
            <span className="text-gray-400">|</span>
          </>
        )}
        <ClientOnly>
          <ButtonHardRefresh className="border-none shadow-none hover:bg-inherit" location={'/'}>
            <Logo width={40} height={40} alt="Scribe Logo" />
          </ButtonHardRefresh>
        </ClientOnly>
      </div>

      <div className="flex flex-row gap-2">
        <ThemeToggle />
        {session?.user && (
          <Popover placement="left">
            <PopoverTrigger>
              <Avatar src={session.user.image || ''} className='cursor-pointer' />
            </PopoverTrigger>
            <PopoverContent>
              <div className="p-1">
                <div className="mb-3 text-base text-slate-700 flex items-center gap-1 dark:text-slate-300">
                  <IconSettings className="size-5" />
                  <Link href={'/settings'}>Settings</Link>
                </div>
                <form action={signOut}>
                  <Button type="submit">Sign Out</Button>
                </form>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </nav>
  )
}

export default Navbar

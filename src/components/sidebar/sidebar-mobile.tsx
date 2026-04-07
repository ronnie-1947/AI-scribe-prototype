// Sidebar for small screens -- hidden on large screens

import React from 'react'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet'
import { Sidebar } from './sidebar'
import SidebarToggle from './sidebar-toggle'
import ConsultationHistory from './consultation-history'

function SidebarMobile() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <span className="lg:hidden">
          <SidebarToggle className="flex" />
        </span>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="inset-y-0 flex h-auto w-[300px] flex-col p-0"
      >
        <Sidebar className="flex">
          <ConsultationHistory/>
        </Sidebar>
      </SheetContent>
    </Sheet>
  )
}

export default SidebarMobile

// Sidebar for large and extra large screens

import React from 'react'
import { Sidebar } from './sidebar'
import ConsultationHistory from './consultation-history'

function SidebarDesktop() {
  return (
    <Sidebar className="peer inset-y-0 z-30 w-0 hidden -translate-x-full border-r bg-muted duration-300 ease-in-out data-[state=open]:translate-x-0 lg:flex data-[state=open]:lg:w-[250px] data-[state=open]:xl:w-[300px] overflow-hidden">
      <ConsultationHistory/>
    </Sidebar>
  )
}

export default SidebarDesktop

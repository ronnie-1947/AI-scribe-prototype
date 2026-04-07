'use client'

import { cn } from '@/lib/utils'
import type { RootState } from '@/redux/store'
import React from 'react'
import { useSelector } from 'react-redux'
import ConsultationHistory from './consultation-history'
import type {CnProps} from "@/types/common_types";


export interface SidebarProps extends CnProps{}

export function Sidebar({ className, children }: SidebarProps) {
  const { open: sidebar } = useSelector((state: RootState) => state.sidebar)

  return (
    <div
      data-state={sidebar ? 'open' : 'closed'}
      className={cn(className, 'h-full flex-col dark:bg-zinc-950')}
    >
      {children}
    </div>
  )
}

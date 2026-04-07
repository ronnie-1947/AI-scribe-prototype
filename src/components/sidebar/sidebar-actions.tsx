'use client'

import React from 'react'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Button } from '../ui/button'
import {IconTrash } from '../ui/icons'
import { usePopover } from '@/context/reset-popover-context'

interface SidebarActionProps {
  consultation: {
    id: string
    name: string
  }
}

function SidebarAction({consultation}: SidebarActionProps) {

  const {openDelConsultationPopover} = usePopover()

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className="size-7 p-0 hover:bg-background"
              onClick={() => openDelConsultationPopover(consultation.id)}
            >
              <IconTrash />
              <span className="sr-only">Delete</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Delete consultation</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      
    </>
  )
}

export default SidebarAction

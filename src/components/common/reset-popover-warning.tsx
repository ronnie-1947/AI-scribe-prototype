'use client'

import React from 'react'
import Popover from '../ui/popover'
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card'
import { Button } from '../ui/button'
import { IconClose, IconTrash } from '../ui/icons'
import { redirect } from 'next/navigation'

interface Props {
  isOpen: boolean
  onClose: () => void
  to: string
}

function ResetToLocation({ isOpen, onClose, to }: Props) {
  const handleReset = () => {
    window.location.href = to
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <Card className="max-w-[98%] xsm:max-w-md mx-auto shadow-lg rounded-lg" onClick={e => e.stopPropagation()}>
        <CardHeader className="p-3">
          <h3 className="font-bold text-lg">Are you absolutely sure?</h3>
        </CardHeader>
        <CardContent className="px-3">
          <p className="text-slate-700 dark:text-slate-300 text-sm">
            By proceeding, you will permanently lose this recording and all associated consultation data.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between px-3">
          <Button variant="default" color="primary" onClick={onClose}>
            <IconClose />
            <span className="ml-2">Cancel</span>
          </Button>
          <Button onClick={handleReset} variant="destructive" color="secondary">
            <IconTrash />
            <span className="ml-2">Reset</span>
          </Button>
        </CardFooter>
      </Card>
    </Popover>
  )
}

export default ResetToLocation

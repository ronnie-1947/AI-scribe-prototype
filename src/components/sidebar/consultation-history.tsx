import {cn} from '@/lib/utils'
import Link from 'next/link'
import React, {Suspense} from 'react'
import {buttonVariants} from '../ui/button'
import ConsultationList from './consultation-list'
import ButtonHardRefresh from '../common/hardrefresh-button'

function ConsultationHistory() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4">
        <h4 className="text-sm font-medium text-nowrap">Previous consultations</h4>
      </div>
      <div className="mb-2 px-2">
        <ButtonHardRefresh
          location="/"
          className="h-10 w-full justify-start bg-zinc-50 px-4 shadow-none transition-colors hover:bg-zinc-200/40 dark:bg-zinc-900 dark:hover:bg-zinc-300/10">
          New Consultation
        </ButtonHardRefresh>
      </div>
      <Suspense
        fallback={
          <div className="flex flex-col flex-1 px-4 space-y-4 overflow-auto">
            {Array.from({length: 10}).map((_, i) => (
              <div key={i} className="w-full h-6 rounded-md shrink-0 animate-pulse bg-zinc-200 dark:bg-zinc-800" />
            ))}
          </div>
        }>
        <ConsultationList />
      </Suspense>
    </div>
  )
}

export default ConsultationHistory

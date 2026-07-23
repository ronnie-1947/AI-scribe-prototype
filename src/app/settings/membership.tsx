'use client'

import { Card } from '@/components/ui/card'

interface MembershipProps {
  notesUsed: number
  noteLimit: number
}

const Membership = ({ notesUsed, noteLimit }: MembershipProps) => {
  const remaining = Math.max(noteLimit - notesUsed, 0)

  return (
    <section className="mt-10 min-h-[calc(100vh_-118px-_theme(spacing.20))]">
      <h1 className="text-slate-800 dark:text-slate-300 text-2xl">Membership Info</h1>
      <Card className="p-5 md:p-7 mt-1 ">
        <div className="flex-col flex gap-3">
          <p className="text-slate-700 dark:text-slate-200">
            Free demo — {noteLimit} recordings included, each with an AI note. This is a portfolio demo with no paid
            plans.
          </p>
          <p className="text-slate-700 dark:text-slate-200 font-medium">
            {notesUsed} of {noteLimit} recordings used ({remaining} remaining)
          </p>
        </div>
      </Card>
    </section>
  )
}

export default Membership

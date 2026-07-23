import React from 'react'
import { RecordingUsage } from '@/lib/demo-limit'

function RecordingLimitBanner({ usage }: { usage: RecordingUsage }) {
  const { remaining, limit, reached } = usage

  return (
    <div
      className={`w-full text-center text-sm px-4 py-2 border-b ${
        reached
          ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900'
          : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900'
      }`}
    >
      {reached ? (
        <span>
          Demo limit reached — you&apos;ve used all {limit} recordings for this account.
        </span>
      ) : (
        <span>
          Free demo — <span className="font-semibold">{remaining}</span> of {limit} recordings remaining.
        </span>
      )}
    </div>
  )
}

export default RecordingLimitBanner

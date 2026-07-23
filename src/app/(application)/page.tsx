import { auth } from '@/auth'
import MediaBoxNotSetup from '@/components/media-recorder/mediabox-notsetup'
import RecordingLimitBanner from '@/components/media-recorder/recording-limit-banner'
import { db } from '@/db'
import { getRecordingUsage } from '@/lib/demo-limit'
import { TemplateType } from '@prisma/client'
import React from 'react'

export default async function Home() {
  const session = await auth()

  const templates = await db.template.findMany({
    where: { OR: [{ type: TemplateType.default }, { userId: session?.user?.id }] },
    select: { id: true, name: true }
  })

  const usage = session?.user?.id
    ? await getRecordingUsage(session.user.id)
    : { used: 0, limit: 0, remaining: 0, reached: false }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <RecordingLimitBanner usage={usage} />
      <div className="flex flex-1 justify-center items-center">
        <MediaBoxNotSetup templates={templates} recordingsReached={usage.reached} />
      </div>
    </div>
  )
}

import { auth } from '@/auth'
import MediaBoxNotSetup from '@/components/media-recorder/mediabox-notsetup'
import { db } from '@/db'
import { TemplateType } from '@prisma/client'
import React from 'react'

export default async function Home() {
  const session = await auth()

  const templates = await db.template.findMany({
    where: { OR: [{ type: TemplateType.default }, { userId: session?.user?.id }] },
    select: { id: true, name: true }
  })

  return (
    <div className="flex flex-1 justify-center items-center">
      <MediaBoxNotSetup templates={templates} />
    </div>
  )
}

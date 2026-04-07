'use server'

import React from 'react'
import { db } from '@/db'
import { auth } from '@/auth'
import RecordingApp from '@/components/consultation/recording-app'
import Consultation from '@/components/consultation'

export interface TemplateIntro {
  id: string
  name: string
}
interface ConsultationProps {
  params: {
    cnsltId: string
  }
  searchParams: {
    recordtype: string
  }
}

async function ConsultationApp({ params: { cnsltId }, searchParams: { recordtype } }: ConsultationProps) {
  const session = await auth()

  if (recordtype === 'record') return <RecordingApp/>

  const consultation = await db.consultation.findFirst({
    where: { id: cnsltId, userId: session?.user?.id, deleted: false },
    include: {
      notes: { orderBy: { createdAt: 'desc' }, take: 1 },
      transcripts: { orderBy: { createdAt: 'desc' }, take: 1 }
    }
  })

  if (!consultation)
    return (
      <div className="flex-1 flex justify-center items-center">
        <h1>Oops!! There is no such consultation. Record a new one</h1>
      </div>
    )

  return (
    <Consultation transcripts={consultation?.transcripts} notes={consultation?.notes} />
  )
}

export default ConsultationApp

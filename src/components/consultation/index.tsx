'use client'

import React, { useState } from 'react'
import { Tabs, Tab } from '@nextui-org/tabs'
import Transcript from './transcript'
import Notes from './notes'
import { Note, Transcript as TranscriptType } from '@prisma/client'

interface ConsultationProps {
  transcripts: TranscriptType[]
  notes: Note[]
}

function PrevConsultationScreen({ transcripts, notes }: ConsultationProps) {

  const [note, setNote] = useState<Note | undefined>(notes?.[0])

  const latestTranscript = transcripts?.[0]
  if (!latestTranscript) return null
  const transcriptStr:any = latestTranscript.transcriptText
  const transcript: { content: string; timestamp: string }[] = JSON.parse(transcriptStr)

  return (
    <div className="flex-1 flex flex-col p-3">
      <Tabs aria-label="options" color="primary" variant="bordered">
        <Tab key="note" title="Note">
          <Notes note={note} setNote={setNote} transcript={latestTranscript}/>
        </Tab>
        <Tab key="transcript" title="Transcript">
          <Transcript transcript={transcript} />
        </Tab>
      </Tabs>
    </div>
  )
}

export default PrevConsultationScreen

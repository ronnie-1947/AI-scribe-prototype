'use client'

import React, { useEffect, useState } from 'react'
import ContentBox from '../common/content-box'
import { Note, Transcript } from '@prisma/client'
import { useSearchParams } from 'next/navigation'
import ReactMarkdown from 'react-markdown'

interface Props {
  note?: Note
  setNote: React.Dispatch<React.SetStateAction<Note | undefined>>
  transcript: Transcript
}

const LIMIT_REACHED_MESSAGE = 'Demo limit reached — 10 AI notes per account.'
const GENERIC_ERROR_MESSAGE = 'Something went wrong generating this note. Please try again.'

function Notes({ note, setNote, transcript }: Props) {
  const searchParams = useSearchParams()
  const templateId = searchParams.get('template')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (note || error) return

    (async function () {
      try {
        // Generate notes via internal API route
        const response = await fetch('/api/notes', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            consultationId: transcript.consultationId,
            templateId: templateId || '',
            transcriptId: transcript.id,
            language: transcript.language || 'en'
          })
        })

        const data = await response.json()

        if (!response.ok || !data?.clinicalNote) {
          setError(data?.error === 'limit' ? LIMIT_REACHED_MESSAGE : GENERIC_ERROR_MESSAGE)
          return
        }

        // Set note state
        if (setNote) setNote(data)
      } catch (error) {
        console.error('ERROR OCCURED', error)
        setError(GENERIC_ERROR_MESSAGE)
      }
    })()
  }, [note, error, setNote, templateId, transcript.consultationId, transcript.id, transcript.language])

  if (error) {
    return (
      <ContentBox>
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      </ContentBox>
    )
  }

  if (!note) {
    return (
      <ContentBox>
        {Array.from({ length: 3 }).map((_, i) => (
          <>
            <div
              key={i}
              className="w-1/2 h-6 rounded-md mb-3 shrink-0 animate-appearance-pulse bg-zinc-200 dark:bg-zinc-800"
            />
            <div
              key={i + 10}
              className="w-full h-8 rounded-md mb-3 shrink-0 animate-appearance-pulse bg-zinc-200 dark:bg-zinc-800"
            />
            <div
              key={i + 20}
              className="w-full h-8 rounded-md mb-3 shrink-0 animate-appearance-pulse bg-zinc-200 dark:bg-zinc-800"
            />
          </>
        ))}
      </ContentBox>
    )
  }

  return (
    <ContentBox>
      <div>
        <ReactMarkdown
          components={{
            h1: ({ node, ...props }) => <h1 className="text-slate-700 dark:text-slate-400 text-2xl mt-3" {...props} />,
            h2: ({ node, ...props }) => (
              <h2 className="text-slate-700 dark:text-slate-400 font-semibold text-lg pt-1" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-slate-700 dark:text-slate-400 font-semibold text-base pt-1" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p
                className="text-[15px] text-slate-800 leading-5 dark:text-slate-200 pt-1 tracking-wider text-justify"
                {...props}
              />
            ),
            li: ({ node, ...props }) => (
              <li className="text-[15px] text-slate-800 leading-5 dark:text-slate-200 tracking-wider px-5" {...props} />
            )
          }}
        >
          {note?.clinicalNote?.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/^"|"$/g, '')}
        </ReactMarkdown>
      </div>
    </ContentBox>
  )
}

export default Notes

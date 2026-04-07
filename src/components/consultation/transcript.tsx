'use client'

import React from 'react'
import ContentBox from '../common/content-box'
import dayjs from 'dayjs'

interface Props {
  transcript: { timestamp: string; content: string }[]
}

function Transcript({ transcript }: Props) {

  return (
    <ContentBox>
      {transcript.map((c, i) => (
        <div key={i} className="mt-4">
          <h3 className="text-xs text-slate-700 dark:text-slate-400 font-bold tracking-wider">
            {dayjs(c.timestamp).format('MMMM D YYYY, h:m a')}
          </h3>
          <p className="text-[15px] text-slate-800 leading-5 dark:text-slate-200 py-2 tracking-wider text-justify">{c.content}</p>
        </div>
      ))}
    </ContentBox>
  )
}

export default Transcript

import React, { useEffect, useRef } from 'react'
import './style.css'
import { useMicrophone } from '@/context/microphone-context-provider'

const BlobAnimation = () => {
  const { microphone } = useMicrophone()
  const blobRef = useRef<HTMLDivElement>(null)


  return (
    <div className=" palette-1 flex flex-col justify-center items-center">
      <div
        ref={blobRef}
        className={`blobs ${microphone?.state === 'recording' ? 'size-48' : 'size-14'} transition-size`}
      >
        <svg viewBox="0 0 1200 1200">
          <g className="blob blob-1">
            <path />
          </g>
          <g className="blob blob-2">
            <path />
          </g>
          <g className="blob blob-3">
            <path />
          </g>
          <g className="blob blob-4">
            <path />
          </g>
          <g className="blob blob-1 alt">
            <path />
          </g>
          <g className="blob blob-2 alt">
            <path />
          </g>
          <g className="blob blob-3 alt">
            <path />
          </g>
          <g className="blob blob-4 alt">
            <path />
          </g>
        </svg>
      </div>
      <p className="text-slate-300 text-center w-full text-nowrap dark:text-slate-700">
        {microphone?.state === 'recording' ? (
          'Recording !'
        ) : (
          <>
            <span className="text-center text-sm">Paused recording.</span><br/>
            <span>Click the play button to start again.</span>
          </>
        )}
      </p>
    </div>
  )
}

export default BlobAnimation

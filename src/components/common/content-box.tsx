'use client'

import React, { useEffect, useRef, useState } from 'react'

interface Props {
  children: React.ReactNode
}

function ContentBox({ children }: Props) {
  const [isAtBottom, setIsAtBottom] = useState(false)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
      const bottom = scrollTop + clientHeight >= scrollHeight - 5
      setIsAtBottom(bottom)
    }
  }

  useEffect(() => {
    if (isAtBottom && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [isAtBottom, children])
  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="max-h-[calc(100vh_-118px-_theme(spacing.20))] overflow-auto px-4"
    >
      {children}
    </div>
  )
}

export default ContentBox

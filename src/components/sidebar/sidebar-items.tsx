'use client'

import { AnimatePresence, motion } from 'framer-motion'
import React, { useEffect, useRef, useState } from 'react'
import SidebarItem from './sidebar-item'
import SidebarAction from './sidebar-actions'

interface SidebarItemsProp {
  serverFetchedConsultations: { id: string; name: string }[]
}

function SidebarItems({ serverFetchedConsultations }: SidebarItemsProp) {
  const [consultations, setConsultations] = useState(serverFetchedConsultations)
  const [isAtBottom, setIsAtBottom] = useState(false)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [page, setPage] = useState(1)

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current
      const bottom = scrollTop + clientHeight >= scrollHeight - 5
      setIsAtBottom(bottom)
    }
  }

  useEffect(() => {
    setConsultations(serverFetchedConsultations)
  }, [serverFetchedConsultations])

  useEffect(() => {
    if (isAtBottom && scrollRef.current) {
      // Fetch ---
    }
  }, [isAtBottom])

  return (
    <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-auto">
      <div className="space-y-2 px-2">
        <AnimatePresence>
          {consultations?.map(
            (consultation, index) =>
              consultation && (
                <motion.div
                  key={consultation?.id}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                >
                  <SidebarItem index={index} consultation={consultation}>
                    <SidebarAction consultation={consultation} />
                  </SidebarItem>
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default SidebarItems

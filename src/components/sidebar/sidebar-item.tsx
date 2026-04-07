'use client'

import { usePathname } from 'next/navigation'
import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import ButtonHardRefresh from '../common/hardrefresh-button'

interface SidebarItemProps {
  children: React.ReactNode
  index: number
  consultation: { id: string; name: string }
}

function SidebarItem({ children, index, consultation }: SidebarItemProps) {
  const currentPath = usePathname()
  const isActive = currentPath === `/consultation/${consultation.id}`
  const shouldAnimate = isActive

  if (!consultation.id) return null

  return (
    <motion.div
      className="relative h-8"
      variants={{
        initial: {
          height: 0,
          opacity: 0
        },
        animate: {
          height: 'auto',
          opacity: 1
        }
      }}
      initial={shouldAnimate ? 'initial' : undefined}
      animate={shouldAnimate ? 'animate' : undefined}
      transition={{
        duration: 0.25,
        ease: 'easeIn'
      }}
    >
      <div className="absolute left-2 top-1 flex size-6 items-center justify-center"></div>
      <ButtonHardRefresh
        location={`/consultation/${consultation.id}`}
        className={cn(
          'group w-full bg-inherit border-none shadow-none hover:text-accent-foreground text-start transition-colors hover:bg-zinc-200/40 dark:hover:bg-zinc-300/10',
          isActive && 'bg-zinc-200 pr-16 font-semibold dark:bg-zinc-800'
        )}
      >
        <div
          className="relative max-h-5 flex-1 select-none overflow-hidden text-ellipsis break-all"
          title={consultation.name}
        >
          <span className="whitespace-nowrap">
            {shouldAnimate ? (
              consultation.name.split('').map((character, index) => (
                <motion.span
                  key={index}
                  variants={{
                    initial: {
                      opacity: 0,
                      x: -100
                    },
                    animate: {
                      opacity: 1,
                      x: 0
                    }
                  }}
                  initial={shouldAnimate ? 'initial' : undefined}
                  animate={shouldAnimate ? 'animate' : undefined}
                  transition={{
                    duration: 0.25,
                    ease: 'easeIn',
                    delay: index * 0.05,
                    staggerChildren: 0.05
                  }}
                >
                  {character}
                </motion.span>
              ))
            ) : (
              <span>{consultation.name}</span>
            )}
          </span>
        </div>
      </ButtonHardRefresh>
      {isActive && <div className="absolute right-2 top-1">{children}</div>}
    </motion.div>
  )
}

export default SidebarItem

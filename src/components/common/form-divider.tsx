import React, { Children } from 'react'

interface DividerProps {
  children: React.ReactNode
}

function FormDivider({ children }: DividerProps) {
  return (
    <div className="relative my-4">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-background px-2 text-muted-foreground">{children}</span>
      </div>
    </div>
  )
}

export default FormDivider

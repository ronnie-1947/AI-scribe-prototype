'use client'

import { Button } from '@nextui-org/button'
import { useFormStatus } from 'react-dom'
import { IconSpinner } from '../ui/icons'
import React from 'react'

interface Props {
  children: React.ReactNode
  fullWidth?: boolean
  color?: 'default' | 'secondary' | 'primary' | 'success' | 'warning' | 'danger'
  icon?: React.ReactNode
}

function FormButton({ children, fullWidth = false, color = 'primary', icon }: Props) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" color={color} fullWidth={fullWidth} isLoading={pending} spinner={<IconSpinner />}>
      {icon && !pending && icon}
      {children}
    </Button>
  )
}

export default FormButton

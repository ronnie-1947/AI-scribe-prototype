"use client"

import { useTransition } from "react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { IconMoon, IconSun } from "@/components/ui/icons"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [_, startTransition] = useTransition()

  const toggleHandler = () => {
    startTransition(() => {
      setTheme(theme === "light" ? "dark" : "light")
    })
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleHandler}>
      {theme === "light" ? <IconMoon /> : <IconSun />}
    </Button>
  )
}

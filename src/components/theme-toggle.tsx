"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-12 h-6 bg-zinc-200 rounded-full relative opacity-60">
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
      </div>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <div 
      className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${isDark ? 'bg-zinc-600' : 'bg-zinc-200'}`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isDark ? 'translate-x-7' : 'translate-x-1'}`}></div>
    </div>
  )
}

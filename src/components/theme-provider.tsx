"use client"

import * as React from "react"
import { type ThemeProviderProps } from "next-themes/dist/types"

// This is a simplified version of next-themes's provider.
// In a real app, you'd `npm install next-themes` and use it directly.
const ThemeContext = React.createContext<
  | {
      theme: string
      setTheme: (theme: string) => void
    }
  | undefined
>(undefined)

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  ...props
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<string>(() => {
    if (typeof window === "undefined") {
      return defaultTheme
    }
    try {
      return localStorage.getItem("theme") || defaultTheme
    } catch (e) {
      return defaultTheme
    }
  })

  React.useEffect(() => {
    const root = window.document.documentElement

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = () => {
      const systemTheme = mediaQuery.matches ? "dark" : "light"
      if (theme === "system") {
        root.classList.remove("light", "dark")
        root.classList.add(systemTheme)
      }
    }

    if (theme === "system") {
      handleChange() // Set initial theme
      mediaQuery.addEventListener("change", handleChange)
    } else {
      root.classList.remove("light", "dark")
      root.classList.add(theme)
    }

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [theme])

  const setTheme = (newTheme: string) => {
    try {
      localStorage.setItem("theme", newTheme)
    } catch (e) {}
    setThemeState(newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }} {...props}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}

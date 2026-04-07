'use client'

import * as React from 'react'
import Loading from '../app/loading'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>('dark')
  const [mounted, setMounted] = React.useState(false)

  
  
  
  React.useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme | null
    let resolved: Theme

    if (stored === 'dark' || stored === 'light') {
      resolved = stored
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      resolved = prefersDark ? 'dark' : 'light'
    }

    applyTheme(resolved)
    setThemeState(resolved)
    setMounted(true)
  }, [])

  function applyTheme(t: Theme) {
    document.documentElement.setAttribute('data-theme', t)
  }

  function setTheme(t: Theme) {
    setThemeState(t)
    applyTheme(t)
    localStorage.setItem('theme', t)
  }

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  
  
  if (!mounted) {
    return <Loading />
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

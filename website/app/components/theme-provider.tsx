'use client'

import * as React from 'react'

type Theme = 'light' | 'dark'

const ThemeContext = React.createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: 'light',
  toggleTheme: () => {},
})

// The theme lives outside React — in localStorage, falling back to the OS
// preference — so it is read with useSyncExternalStore. The server snapshot is
// 'light', and React swaps in the stored theme after hydration without a
// mismatch. Subscribing to `storage` and the media query keeps other tabs and an
// OS switch in step too.
const STORAGE_KEY = 'theme'
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  window.addEventListener('storage', onChange)
  media.addEventListener('change', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
    media.removeEventListener('change', onChange)
  }
}

function getSnapshot(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const getServerSnapshot = (): Theme => 'light'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggleTheme = () => {
    localStorage.setItem(STORAGE_KEY, theme === 'dark' ? 'light' : 'dark')
    listeners.forEach((notify) => notify())
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return React.useContext(ThemeContext)
}

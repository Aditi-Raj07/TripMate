import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'tripmate-theme'

export const THEMES = [
  { id: 'default', name: 'Default Theme', primary: '#3563F6', secondary: '#8065F6', bg: '#F7F9FC', dark: false },
  { id: 'ocean', name: 'Ocean Blue', primary: '#2563EB', secondary: '#0EA5E9', bg: '#F8FAFC', dark: false },
  { id: 'midnight', name: 'Midnight Dark', primary: '#6366F1', secondary: '#8B5CF6', bg: '#09090B', dark: true },
  { id: 'sunset', name: 'Sunset Orange', primary: '#F97316', secondary: '#FB7185', bg: '#FFF7ED', dark: false },
  { id: 'emerald', name: 'Emerald Green', primary: '#059669', secondary: '#14B8A6', bg: '#F0FDF4', dark: false },
  { id: 'royal', name: 'Royal Purple', primary: '#7C3AED', secondary: '#A855F7', bg: '#FAF5FF', dark: false },
  { id: 'rose', name: 'Rose Pink', primary: '#E11D48', secondary: '#F472B6', bg: '#FFF1F2', dark: false },
  { id: 'cyber', name: 'Cyber Neon', primary: '#22D3EE', secondary: '#A3E635', bg: '#080D16', dark: true },
  { id: 'minimal', name: 'Minimal Light', primary: '#334155', secondary: '#64748B', bg: '#FFFFFF', dark: false },
]

const THEME_IDS = THEMES.map((t) => t.id)
const LEGACY = { light: 'default', dark: 'midnight' }

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (THEME_IDS.includes(saved)) return saved
    if (LEGACY[saved]) return LEGACY[saved]
  } catch {}
  return 'default'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {}
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove('theme-switching'))
    )
    return () => cancelAnimationFrame(id)
  }, [theme])

  const setTheme = (t) => {
    if (THEME_IDS.includes(t)) setThemeState(t)
  }
  const toggleTheme = () =>
    setThemeState((t) => (t === 'midnight' || t === 'cyber' ? 'default' : 'midnight'))

  return (
    <ThemeContext.Provider
      value={{ theme, themes: THEMES, setTheme, toggleTheme, isDark: theme === 'midnight' || theme === 'cyber' }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}

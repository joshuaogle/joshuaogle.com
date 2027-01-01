'use client'

import { useSyncExternalStore } from 'react'
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid'
import { getColorScheme, setColorScheme, subscribeToColorScheme } from '../lib/color-scheme'
import styles from '../styles/components/_footer.module.css'

// The sun in light mode, the moon in dark mode; click to change. Both icons are rendered
// and CSS shows the one that matches the <html> attribute the inline script in
// app/layout.tsx sets, so it's right before hydration. The server snapshot is a placeholder.
const ThemeSwitch = () => {
  const isDarkMode = useSyncExternalStore(
    subscribeToColorScheme,
    () => getColorScheme() === 'dark',
    () => true,
  )
  const label = `Switch to ${isDarkMode ? 'light' : 'dark'} mode`

  return (
    <button
      type="button"
      className={styles.themeButton}
      onClick={() => setColorScheme(isDarkMode ? 'light' : 'dark')}
      aria-label={label}
      title={label}>
      <SunIcon className={styles.sun} aria-hidden="true" />
      <MoonIcon className={styles.moon} aria-hidden="true" />
    </button>
  )
}

export default ThemeSwitch

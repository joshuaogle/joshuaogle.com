'use client'

import { useSyncExternalStore } from 'react'

const MINUTE = 60_000

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, MINUTE / 4)
  return () => clearInterval(id)
}

// Joshua's local time, updated each minute. Null during server rendering and hydration:
// the static HTML is built ahead of time, so the server can't know when a visitor arrives.
// The snapshot is a whole minute, so it stays stable between ticks.
const LocalTime = () => {
  const minute = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / MINUTE), () => null)
  const time = minute === null ? 'Loading...' : new Date(minute * MINUTE).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    timeZone: 'America/Denver',
  })

  return <>{time} local time</>
}

export default LocalTime

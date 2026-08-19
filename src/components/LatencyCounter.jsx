import { useEffect, useState } from 'react'

export default function LatencyCounter({ target, unit = 'ms' }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const steps = 20
    const increment = Math.max(1, Math.round(target / steps))
    const intervalId = setInterval(() => {
      setValue((current) => {
        const next = current + increment
        if (next >= target) {
          clearInterval(intervalId)
          return target
        }
        return next
      })
    }, 30)

    return () => clearInterval(intervalId)
  }, [target])

  return (
    <span className="latency-counter">
      {value}{unit}
    </span>
  )
}
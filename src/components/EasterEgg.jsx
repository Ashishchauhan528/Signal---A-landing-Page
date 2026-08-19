import { useState, useCallback } from 'react'
import { useKonami } from '../hooks/useKonami.js'
import './EasterEgg.css'

export default function EasterEgg() {
  const [visible, setVisible] = useState(false)

  const trigger = useCallback(() => {
    document.body.classList.add('egg-active')
    setVisible(true)
    setTimeout(() => {
      setVisible(false)
      document.body.classList.remove('egg-active')
    }, 3000)
  }, [])

  useKonami(trigger)

  return (
    <div className={`egg-toast ${visible ? 'egg-toast--show' : ''}`}>
      📡 signal found. you weren't supposed to see this.
    </div>
  )
}
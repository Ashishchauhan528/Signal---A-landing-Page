import { useEffect, useRef } from 'react'

const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

export function useKonami(onUnlock) {
  const positionRef = useRef(0)

  useEffect(() => {
    function handleKeyDown(e) {
      const expectedKey = KONAMI_SEQUENCE[positionRef.current]
      const matched = e.key === expectedKey

      positionRef.current = matched ? positionRef.current + 1 : 0

      if (positionRef.current === KONAMI_SEQUENCE.length) {
        positionRef.current = 0
        onUnlock()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onUnlock])
}
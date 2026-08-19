import { useReveal } from '../hooks/useReveal.js'

export default function Reveal({ children, className = '' }) {
  const [ref, isVisible] = useReveal()

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}
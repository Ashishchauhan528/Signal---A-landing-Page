import './StatusDot.css'

export default function StatusDot({ status = 'ok', pulse = false }) {
  return <span className={`status-dot status-dot--${status} ${pulse ? 'status-dot--pulse' : ''}`} />
}
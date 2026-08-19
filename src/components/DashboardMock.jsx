import StatusDot from './StatusDot.jsx'
import Sparkline from './Sparkline.jsx'
import LatencyCounter from './LatencyCounter.jsx'
import './DashboardMock.css'

const monitors = [
  {
    name: 'API Gateway',
    endpoint: 'api.yourapp.com/health',
    status: 'ok',
    latency: 84,
    history: [14, 12, 13, 8, 10, 6, 9, 7],
  },
  {
    name: 'Auth Service',
    endpoint: 'auth.yourapp.com/status',
    status: 'warn',
    latency: 312,
    history: [10, 8, 14, 12, 16, 13, 17, 15],
  },
  {
    name: 'Payments',
    endpoint: 'pay.yourapp.com/ping',
    status: 'ok',
    latency: 61,
    history: [12, 13, 11, 12, 9, 11, 8, 10],
  },
]

const statusColor = { ok: 'var(--ok)', warn: 'var(--warn)', down: 'var(--down)' }

export default function DashboardMock() {
  return (
    <div className="dashboard-mock">
      <div className="dashboard-mock__head">
        <span className="dashboard-mock__dot" style={{ background: 'var(--down)' }} />
        <span className="dashboard-mock__dot" style={{ background: 'var(--warn)' }} />
        <span className="dashboard-mock__dot" style={{ background: 'var(--ok)' }} />
        <span className="dashboard-mock__title">signal — live monitors</span>
      </div>

      {monitors.map((monitor, index) => (
        <div key={monitor.name}>
          <div className="dashboard-mock__row">
            <div className="dashboard-mock__left">
              <StatusDot status={monitor.status} pulse={monitor.status === 'ok'} />
              <div>
                <div className="dashboard-mock__name">{monitor.name}</div>
                <div className="dashboard-mock__endpoint">{monitor.endpoint}</div>
              </div>
            </div>
            <div className="dashboard-mock__right">
              <Sparkline data={monitor.history} color={statusColor[monitor.status]} />
              <LatencyCounter target={monitor.latency} />
            </div>
          </div>
          {index < monitors.length - 1 && <div className="dashboard-mock__divider" />}
        </div>
      ))}
    </div>
  )
}
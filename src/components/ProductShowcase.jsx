import StatusDot from './StatusDot.jsx'
import Reveal from './Reveal.jsx'
import './ProductShowcase.css'

const monitors = [
  { name: 'API Gateway', status: 'ok', uptime: '99.98%', latency: '86ms' },
  { name: 'Auth Service', status: 'warn', uptime: '99.41%', latency: '340ms' },
  { name: 'Payments API', status: 'ok', uptime: '99.95%', latency: '64ms' },
  { name: 'Webhook Relay', status: 'ok', uptime: '100%', latency: '41ms' },
]

const incidents = [
  { text: 'Payments API — 2m 47s outage, timeout on /charge', time: 'Aug 14, 03:12' },
  { text: 'Auth Service — latency spike above 500ms threshold', time: 'Aug 11, 19:04' },
]

export default function ProductShowcase() {
  return (
    <section id="product">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">the product</div>
          <h2>Every endpoint, one screen.</h2>
          <p>
            This is an illustrative view of the Signal dashboard — real layout, sample
            data, so you know exactly what you'd be looking at every morning.
          </p>
        </Reveal>

        <Reveal className="showcase-panel">
          <div className="showcase-panel__topbar">
            <div className="showcase-panel__tabs">
              <div className="showcase-panel__tab showcase-panel__tab--active">Monitors</div>
              <div className="showcase-panel__tab">Incidents</div>
              <div className="showcase-panel__tab">Settings</div>
            </div>
            <span className="mono-note">Updated 12s ago</span>
          </div>

          <div className="showcase-panel__body">
            <table className="monitor-table">
              <thead>
                <tr>
                  <th>Monitor</th>
                  <th>Status</th>
                  <th>Uptime (30d)</th>
                  <th>Avg latency</th>
                </tr>
              </thead>
              <tbody>
                {monitors.map((m) => (
                  <tr key={m.name}>
                    <td>{m.name}</td>
                    <td>
                      <StatusDot status={m.status} />
                      <span style={{ marginLeft: 6 }}>
                        {m.status === 'ok' ? 'Operational' : 'Degraded'}
                      </span>
                    </td>
                    <td className={`uptime-pill ${m.status !== 'ok' ? 'uptime-pill--warn' : ''}`}>
                      {m.uptime}
                    </td>
                    <td className="mono-cell">{m.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="incident-log">
              <div className="incident-log__title">Recent incidents</div>
              {incidents.map((incident) => (
                <div className="incident-log__item" key={incident.text}>
                  <span className="incident-log__status">RESOLVED</span>
                  <span>{incident.text}</span>
                  <span className="incident-log__time">{incident.time}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
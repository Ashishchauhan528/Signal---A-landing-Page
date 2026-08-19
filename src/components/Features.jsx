import Reveal from './Reveal.jsx'
import './Features.css'

const features = [
  {
    title: "Checks that don't cry wolf",
    body: "A single slow response doesn't page you. Signal retries from a second region before it decides something's actually wrong.",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: 'Alerts where you already are',
    body: 'Slack, email, or a plain webhook you point anywhere. No app to install just to see a red dot.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
      </svg>
    ),
  },
  {
    title: 'Latency history, not just up/down',
    body: 'See the slow creep before it becomes an outage — 90 days of trend data on every endpoint, free.',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3v18h18" />
        <path d="M7 15l4-6 4 3 5-8" />
      </svg>
    ),
  },
]

export default function Features() {
  return (
    <section id="features">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">why signal</div>
          <h2>Built for teams without an ops person.</h2>
          <p>Three things it does well, instead of forty things it does adequately.</p>
        </Reveal>

        <Reveal className="feature-grid">
          {features.map((f) => (
            <div className="feature-tile" key={f.title}>
              <div className="feature-tile__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
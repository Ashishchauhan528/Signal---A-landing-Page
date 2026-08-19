import DashboardMock from './DashboardMock.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <svg className="hero__wire" viewBox="0 0 1180 340" preserveAspectRatio="none">
        <path d="M-50,180 L60,180 L100,60 L140,280 L180,180 L260,180 L300,120 L340,180 L1230,180" />
      </svg>

      <div className="wrap hero__grid">
        <div>
          <div className="eyebrow">● all systems monitored</div>
          <h1>
            Know the moment your API breaks — <em>before your users do.</em>
          </h1>
          <p className="hero__sub">
            Signal pings your endpoints every 30 seconds, tracks latency trends over time,
            and alerts you the second something looks wrong. No dashboard you need a manual
            to read.
          </p>
          <div className="hero__ctas">
            <a href="#pricing" className="btn-primary">Start monitoring free</a>
            <a href="#product" className="btn-ghost">See how it works</a>
          </div>
          <div className="mono-note">No credit card. 3 monitors free, forever.</div>
        </div>

        <DashboardMock />
      </div>
    </section>
  )
}
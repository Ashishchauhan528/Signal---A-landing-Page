import Reveal from './Reveal.jsx'
import './CtaBand.css'

export default function CtaBand() {
  return (
    <section id="pricing">
      <div className="wrap">
        <Reveal className="cta-band">
          <div>
            <h2>Start watching your API in the next 2 minutes.</h2>
            <p>Free for up to 3 monitors. No credit card, no sales call.</p>
          </div>
          <a href="#" className="btn-primary">Start monitoring free</a>
        </Reveal>
      </div>
    </section>
  )
}
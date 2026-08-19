import StatusDot from './StatusDot.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <div className="footer__logo">
            <StatusDot status="ok" />
            Signal
          </div>
          <p className="footer__note">
            A small, honest monitoring tool. Built by one person who got tired of finding
            out about outages from users.
          </p>
        </div>
        <div className="footer__links">
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#">GitHub</a>
          <a href="#">Status</a>
        </div>
      </div>
    </footer>
  )
}
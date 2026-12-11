import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Fingerprint } from 'lucide-react';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const nav = [
    ['Platform', '/platform'],
    ['For You', '/solutions'],
    ['Opportunities', '/workspace/campaigns'],
    ['About', '/about']
  ];

  return (
    <div className="ap-site">
      <header className="ap-header">
        <div className="ap-nav">
          <Link to="/" className="ap-brand" onClick={() => setOpen(false)}>
            <span className="ap-brand-icon"><Fingerprint size={25}/></span>
            <span>AFFILIATOR<span className="ap-brand-light">PASSPORT</span><small>YOUR GROWTH IDENTITY</small></span>
          </Link>
          <nav className={open ? 'ap-links ap-links-open' : 'ap-links'}>
            {nav.map(([label, url]) => (
              <NavLink key={url} to={url} onClick={() => setOpen(false)}>{label}</NavLink>
            ))}
            <Link to="/workspace" className="ap-mobile-workspace" onClick={() => setOpen(false)}>Explore workspace ↗</Link>
          </nav>
          <div className="ap-nav-actions">
            <Link to="/workspace" className="ap-login">Explore demo</Link>
            <Link to="/register" className="ap-button ap-button-small">Get your Passport <ArrowUpRight size={16}/></Link>
          </div>
          <button className="ap-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="ap-footer">
        <div className="ap-footer-main">
          <div>
            <Link to="/" className="ap-brand ap-footer-brand">
              <span className="ap-brand-icon"><Fingerprint size={25}/></span>
              <span>AFFILIATOR<span className="ap-brand-light">PASSPORT</span><small>YOUR GROWTH IDENTITY</small></span>
            </Link>
            <p>Your influence is an asset.<br/>Build it. Prove it. Grow with it.</p>
          </div>
          <div><b>Explore</b><Link to="/platform">The platform</Link><Link to="/solutions">Who it's for</Link><Link to="/workspace">Product demo</Link></div>
          <div><b>Join the ecosystem</b><Link to="/register">Get your Passport</Link><Link to="/workspace/campaigns">Explore opportunities</Link><Link to="/contact">Partnership inquiries</Link></div>
          <div className="ap-footer-cta"><span>YOUR NEXT CHAPTER STARTS HERE</span><h3>Stop being just another profile.</h3><Link to="/register" className="ap-button">Build your Passport <ArrowUpRight size={16}/></Link></div>
        </div>
        <div className="ap-footer-bottom">
          <span>© {new Date().getFullYear()} Affiliator Passport. All rights reserved.</span>
          <span>A product by PT Rakasa Teknologi Indonesia</span>
        </div>
      </footer>
    </div>
  );
}

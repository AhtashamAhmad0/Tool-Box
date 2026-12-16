import { Link, NavLink, useLocation } from 'react-router-dom';
import { Wrench } from 'lucide-react';

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="logo"><span className="logo-mark"><Wrench size={18} /></span>Toolbox</Link>
        <nav className="top-nav" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <a href={pathname === '/' ? '#tools' : '/#tools'}>All tools</a>
          <a href={pathname === '/' ? '#how' : '/#how'}>How it works</a>
        </nav>
        <a className="btn small" href={pathname === '/' ? '#tools' : '/#tools'}>Browse tools</a>
      </div>
    </header>
  );
}

import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const isActive = (path) => (location.pathname === path ? 'active' : '');

  return (
    <nav className={`navbar navbar-expand-lg fixed-top${isHome ? '' : ' scrolled force-scrolled'}`}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="/assets/images/logo.jpg" alt="CODXCURE" style={{ height: '45px' }} />
        </Link>
        <button
          className="navbar-toggler navbar-dark"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/')}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/about')}`} to="/about">About Us</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/services')}`} to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/portfolio')}`} to="/portfolio">Portfolio</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/contact')}`} to="/contact">Contact</Link>
            </li>
          </ul>
          <Link to="/contact" className="btn btn-primary ms-lg-3">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}

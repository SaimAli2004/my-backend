import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <Link to="/" className="footer-logo">
              <img src="/assets/images/logo.jpg" alt="CODXCURE" style={{ height: '50px' }} />
            </Link>
            <p className="footer-text">
              A premium software house delivering modern, responsive, and scalable web solutions globally.
            </p>
            <div className="social-links">
              <a href="#"><i className="fa-brands fa-facebook-f" /></a>
              <a href="#"><i className="fa-brands fa-twitter" /></a>
              <a href="#"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="#"><i className="fa-brands fa-instagram" /></a>
            </div>
          </div>
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="footer-heading">Services</h5>
            <ul className="footer-links">
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">E-Commerce</Link></li>
              <li><Link to="/services">UI/UX Design</Link></li>
              <li><Link to="/services">Admin Dashboards</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 mb-4">
            <h5 className="footer-heading">Contact Info</h5>
            <ul className="footer-links">
              <li><i className="fa-solid fa-location-dot me-2 text-danger" /> 123 Tech Park, Innovation City</li>
              <li><i className="fa-solid fa-phone me-2 text-danger" /> +1 234 567 8900</li>
              <li><i className="fa-solid fa-envelope me-2 text-danger" /> hello@codxcure.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; 2026 <img src="/assets/images/logo.jpg" alt="CODXCURE" style={{ height: '1em', verticalAlign: 'middle' }} />.
            {' '}All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

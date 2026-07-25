import { Link } from 'react-router-dom';
import SubscribeForm from './SubscribeForm.jsx';

/* Same footer on every page — the homepage style-3 footer with subscribe band */
export default function Footer() {
  return (
    <footer
      className="site-footer style-3 background-luminosity overlay-black-dark"
      id="footer"
      style={{ backgroundImage: 'url(/images/large-pic2.jpg)' }}
    >
      <div className="footer-subscribe-wrapper">
        <div className="container">
          <div className="wrapper-inner">
            <div className="row align-items-center">
              <div className="col-xl-6 col-lg-9">
                <h2 className="title text-white m-b0">
                  Don&rsquo;t miss our weekly updates about donations
                </h2>
              </div>
              <div className="col-xl-6 col-lg-9">
                <SubscribeForm variant="footer" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-xl-4 col-lg-12 col-md-12">
              <div className="widget widget_about">
                <div className="footer-logo logo-white">
                  <Link to="/">
                    <img src="/images/images-logo-white-3.png" alt="Akcel" />
                  </Link>
                </div>
                <p>
                  Akcel is a Crowdfunding &amp; Charity platform rebuilt on the MERN stack — raise
                  funds for medical, education, community and creative causes.
                </p>
                <div className="dz-social-icon style-1">
                  <ul>
                    <li><a target="_blank" rel="noreferrer" className="fab fa-facebook-f" href="https://www.facebook.com/"></a></li>
                    <li><a target="_blank" rel="noreferrer" className="fab fa-instagram" href="https://www.instagram.com/"></a></li>
                    <li><a target="_blank" rel="noreferrer" className="fab fa-twitter" href="https://twitter.com/"></a></li>
                    <li><a target="_blank" rel="noreferrer" className="fab fa-youtube" href="https://youtube.com/"></a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-4 col-md-3 col-6">
              <div className="widget widget_services">
                <h5 className="footer-title">Resources</h5>
                <ul>
                  <li><Link to="/project-story">Success Stories</Link></li>
                  <li><Link to="/browse-fundraiser">Browse Fundraiser</Link></li>
                  <li><Link to="/become-a-fundraiser">Become A Fundraiser</Link></li>
                  <li><Link to="/project-categories">Categories</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-2 col-lg-4 col-md-3 col-6">
              <div className="widget widget_services">
                <h5 className="footer-title">Company</h5>
                <ul>
                  <li><Link to="/about-us">About Us</Link></li>
                  <li><Link to="/project">Project</Link></li>
                  <li><Link to="/contact-us">Contact Us</Link></li>
                  <li><Link to="/faq">Faq</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div className="widget widget_getintuch">
                <h5 className="footer-title">Get in Touch with Us</h5>
                <ul>
                  <li>
                    <i className="fas fa-map-marker-alt text-primary"></i>
                    <span>140307, Jhanjeri, Mohali, Punjab, India</span>
                  </li>
                  <li>
                    <i className="fa-solid fa-phone text-primary"></i>
                    <span>+91 8730807180</span>
                  </li>
                  <li>
                    <i className="fa fa-envelope text-primary"></i>
                    <span>support@akcel.com</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="text-center">
            <span className="copyright-text">
              Akcel Crowdfunding &amp; Charity — MERN Edition &copy; {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

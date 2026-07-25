import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function NavMenu({ onNavigate }) {
  const [open, setOpen] = useState(null);
  const toggle = (key) => setOpen((cur) => (cur === key ? null : key));

  const subMenu = (key, label, items) => (
    <li className={`sub-menu-down ${open === key ? 'open' : ''}`}>
      <a
        href="#!"
        onClick={(e) => {
          e.preventDefault();
          toggle(key);
        }}
      >
        {label}
      </a>
      <ul className="sub-menu" style={open === key ? { display: 'block' } : undefined}>
        {items.map(([to, text]) => (
          <li key={to}>
            <NavLink to={to} onClick={onNavigate}>
              {text}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );

  return (
    <ul className="nav navbar-nav navbar navbar-left">
      <li>
        <NavLink to="/" onClick={onNavigate}>
          Home
        </NavLink>
      </li>
      {subMenu('pages', 'Pages', [
        ['/about-us', 'About Us'],
        ['/faq', 'Faq'],
        ['/project-story', 'Success Stories']
      ])}
      {subMenu('fundraiser', 'Fundraiser', [
        ['/browse-fundraiser', 'Browse Fundraiser'],
        ['/become-a-fundraiser', 'Become A Fundraiser']
      ])}
      {subMenu('projects', 'Projects', [
        ['/project', 'Project'],
        ['/project-categories', 'Project Categories']
      ])}
      <li>
        <NavLink to="/contact-us" onClick={onNavigate}>
          Contact Us
        </NavLink>
      </li>
    </ul>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const { user, logout } = useAuth();
  const [fixed, setFixed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setFixed(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const logo = isHome ? '/images/images-logo-3.png' : '/images/images-logo.png';

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={
          isHome
            ? 'site-header mo-left header-transparent header style-2'
            : 'site-header mo-left header style-1'
        }
      >
        {!isHome && (
          <div className="top-bar">
            <div className="container">
              <div className="dz-topbar-inner d-flex justify-content-between align-items-center">
                <div className="dz-topbar-left">
                  <ul>
                    <li>Welcome to Akcel, Crowdfunding &amp; Charity Agency</li>
                    <li>
                      {user ? (
                        <a
                          href="#!"
                          className="badge badge-primary btn-login"
                          onClick={(e) => {
                            e.preventDefault();
                            logout();
                          }}
                        >
                          <i className="flaticon-logout me-2"></i>Logout ({user.name})
                        </a>
                      ) : (
                        <a
                          href="#!"
                          className="badge badge-primary btn-login"
                          data-bs-toggle="modal"
                          data-bs-target="#modalLogin"
                        >
                          <i className="flaticon-logout me-2"></i>Login / Sign Up
                        </a>
                      )}
                    </li>
                  </ul>
                </div>
                <div className="dz-topbar-right">
                  <ul>
                    <li>
                      <i className="fas fa-phone"></i> +91 8730807180
                    </li>
                    <li>
                      <i className="fas fa-envelope"></i>support@akcel.com
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`sticky-header main-bar-wraper navbar-expand-lg ${fixed ? 'is-fixed' : ''}`}>
          <div className="main-bar clearfix">
            <div className={`${isHome ? 'container-fluid' : 'container'} clearfix`}>
              <div className="logo-header mostion logo-dark">
                <Link to="/">
                  <img src={logo} alt="Akcel" />
                </Link>
              </div>
              {isHome && (
                <div className="logo-header mostion logo-light">
                  <Link to="/">
                    <img src="/images/images-logo-white-3.png" alt="Akcel" />
                  </Link>
                </div>
              )}

              <button
                className={`navbar-toggler navicon justify-content-end ${menuOpen ? 'open' : 'collapsed'}`}
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle navigation"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>

              <div className="extra-nav">
                {isHome ? (
                  <div className="extra-cell d-flex align-items-center">
                    <ul className="nav-link-list">
                      {user ? (
                        <li>
                          <a
                            href="#!"
                            className="btn-login text-primary"
                            onClick={(e) => {
                              e.preventDefault();
                              logout();
                            }}
                          >
                            Logout
                          </a>
                        </li>
                      ) : (
                        <>
                          <li>
                            <a
                              href="#!"
                              className="btn-login text-primary"
                              data-bs-toggle="modal"
                              data-bs-target="#modalLogin"
                            >
                              Login
                            </a>
                          </li>
                          <li>
                            <a
                              href="#!"
                              className="btn-login"
                              data-bs-toggle="modal"
                              data-bs-target="#modalLogin"
                            >
                              Sign Up
                            </a>
                          </li>
                        </>
                      )}
                    </ul>
                    <a
                      className="btn btn-primary btnhover1"
                      href="#!"
                      data-bs-toggle="modal"
                      data-bs-target="#modalDonate"
                    >
                      <span>Donate Now</span>
                      <i className="flaticon-heart ms-3"></i>
                    </a>
                    <a
                      href="#!"
                      className="menu-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        setSidebarOpen(true);
                      }}
                    >
                      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="22" y="11" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect x="11" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect x="22" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect x="11" y="11" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect x="11" y="22" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect y="11" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect x="22" y="22" width="4" height="4" rx="2" fill="#003B4A"></rect>
                        <rect y="22" width="4" height="4" rx="2" fill="#003B4A"></rect>
                      </svg>
                    </a>
                  </div>
                ) : (
                  <div className="extra-cell">
                    {user ? (
                      <a href="#!" onClick={(e) => { e.preventDefault(); logout(); }} className="btn btn-outline-secondary btnhover1">
                        <i className="fa-solid fa-user"></i>
                        <span className="m-l10">{user.name}</span>
                      </a>
                    ) : (
                      <a
                        href="#!"
                        data-bs-toggle="modal"
                        data-bs-target="#modalLogin"
                        className="btn btn-outline-secondary btnhover1"
                      >
                        <i className="fa-solid fa-user"></i>
                        <span className="m-l10">My Account</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div
                className={`header-nav navbar-collapse collapse justify-content-${isHome ? 'start' : 'end'} ${menuOpen ? 'show' : ''}`}
                id="navbarNavDropdown"
              >
                <div className="logo-header logo-dark">
                  <Link to="/">
                    <img src={logo} alt="Akcel" />
                  </Link>
                </div>
                <NavMenu onNavigate={closeMenu} />
                <div className="header-bottom">
                  {!user && (
                    <a
                      href="#!"
                      className="btn btn-light btn-login btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#modalLogin"
                      onClick={closeMenu}
                    >
                      <i className="flaticon-logout me-3"></i>Login / Sign Up
                    </a>
                  )}
                  <div className="dz-social-icon">
                    <ul>
                      <li><a className="fab fa-facebook-f" href="https://www.facebook.com/" target="_blank" rel="noreferrer"></a></li>
                      <li><a className="fab fa-twitter" href="https://twitter.com/" target="_blank" rel="noreferrer"></a></li>
                      <li><a className="fab fa-linkedin-in" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"></a></li>
                      <li><a className="fab fa-instagram" href="https://www.instagram.com/" target="_blank" rel="noreferrer"></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contact sidebar (opened from home header dots button) */}
      <div className={`contact-sidebar ${sidebarOpen ? 'active' : ''}`}>
        <div className="contact-box">
          <div className="logo-contact logo-dark">
            <Link to="/">
              <img src="/images/images-logo-3.png" alt="Akcel" />
            </Link>
          </div>
          <div className="m-b50 contact-text">
            <div className="dz-title">
              <h4>About us</h4>
              <div className="dz-separator style-1 text-primary mb-0"></div>
            </div>
            <p>
              Akcel is a crowdfunding &amp; charity platform where anyone can raise funds for
              medical, education, community and creative causes.
            </p>
            <Link to="/about-us" className="btn btn-primary btn-sm" onClick={() => setSidebarOpen(false)}>
              READ MORE
            </Link>
          </div>
          <div className="dz-title">
            <h4>Contact Info</h4>
            <div className="dz-separator style-1 text-primary mb-0"></div>
          </div>
          <div className="icon-bx-wraper left">
            <div className="icon-md m-r20">
              <span className="icon-cell">
                <i className="las la-phone-volume"></i>
              </span>
            </div>
            <div className="icon-content">
              <h5 className="tilte">Call Now</h5>
              <p className="m-b0">+91 8730807180</p>
            </div>
          </div>
          <div className="icon-bx-wraper left">
            <div className="icon-md m-r20">
              <span className="icon-cell">
                <i className="las la-envelope-open"></i>
              </span>
            </div>
            <div className="icon-content">
              <h5 className="tilte">Email Now</h5>
              <p className="m-b0">support@akcel.com</p>
            </div>
          </div>
          <div className="icon-bx-wraper left">
            <div className="icon-md m-r20">
              <span className="icon-cell">
                <i className="las la-map-marker"></i>
              </span>
            </div>
            <div className="icon-content">
              <h5 className="tilte">Location</h5>
              <p className="m-b0">140307, Jhanjeri, Mohali, Punjab, India</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className="menu-close"
        onClick={() => setSidebarOpen(false)}
        style={sidebarOpen ? { display: 'block' } : undefined}
      ></div>
    </>
  );
}

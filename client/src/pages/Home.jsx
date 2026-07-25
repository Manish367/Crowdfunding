import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import api, { formatINR } from '../api.js';
import { TrendingCard } from '../components/CampaignCard.jsx';
import SubscribeForm from '../components/SubscribeForm.jsx';
import Counter from '../components/Counter.jsx';

const SERVICES = [
  'Industry’s best fundraising success',
  'Supported By 55,00,000+ Donors',
  'Easy-To-Manage Tools To Boost Results',
  'Akcel Get Expert Support 24/7',
  'A Dedicated Smart-Dashboard',
  'Receive donations via all popular payment',
  'International Payment Support',
  'Withdraw Funds Without Hassle'
];

const TESTIMONIALS = [
  { image: '/images/large-pic1.jpg', name: 'Lindsay S.' },
  { image: '/images/large-pic2.jpg', name: 'Marcus T.' },
  { image: '/images/large-pic3.jpg', name: 'Priya K.' }
];

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [stats, setStats] = useState(null);
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [contactMsg, setContactMsg] = useState(null);

  useEffect(() => {
    api
      .get('/campaigns', { params: { limit: 6, status: 'active' } })
      .then((res) => setTrending(res.data.campaigns))
      .catch(() => {});
    api
      .get('/stats')
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  const setC = (k) => (e) => setContactForm((f) => ({ ...f, [k]: e.target.value }));

  const submitContact = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/contact', contactForm);
      setContactMsg({ ok: true, text: res.data.message });
      setContactForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setContactMsg({ ok: false, text: err.response?.data?.message || 'Something went wrong' });
    }
  };

  const slides = [
    {
      bg: '/images/large-pic1.jpg',
      media: '/images/slider2-pic1.png',
      mediaClass: 'banner-media',
      sub: 'GIVE A HAND TO MAKE',
      title: 'Your Donation Can Change the World'
    },
    {
      bg: '/images/large-pic3.jpg',
      media: '/images/slider2-pic2.png',
      mediaClass: 'banner-media2',
      sub: 'INNOVATIONS IN TECHNOLOGY',
      title: 'We Help Surface Innovations'
    }
  ];

  return (
    <div className="page-content bg-white">
      {/* Banner */}
      <div className="main-bnr-two">
        <Swiper
          modules={[Navigation, Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1200}
          navigation={{ prevEl: '.main-btn-prev', nextEl: '.main-btn-next' }}
          autoplay={{ delay: 6000 }}
          loop
          className="main-slider"
        >
          {slides.map((s, i) => (
            <SwiperSlide key={i}>
              <div className="banner-inner" style={{ backgroundImage: `url(${s.bg})` }}>
                <div className="container-fluid">
                  <div className="row">
                    <div className="col-xl-6 col-md-5">
                      <div className={s.mediaClass}>
                        <img src={s.media} alt="" />
                      </div>
                    </div>
                    <div className="col-xl-6 col-md-7">
                      <div className="banner-content">
                        <div className="top-content">
                          <h5 className="sub-title text-primary">{s.sub}</h5>
                          <h1 className="title">{s.title}</h1>
                          <p>
                            Every contribution counts. Support verified fundraisers for medical
                            emergencies, education, community development and more — and track
                            exactly how your donation makes a difference.
                          </p>
                          <div className="d-flex align-items-center">
                            <a
                              className="btn btn-primary btnhover1"
                              href="#!"
                              data-bs-toggle="modal"
                              data-bs-target="#modalDonate"
                            >
                              <span>Donate</span>
                              <i className="flaticon-heart ms-3"></i>
                            </a>
                            <Link to="/about-us" className="btn btn-light btnhover2">
                              Learn More <i className="flaticon-right-arrow ms-3"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="bottom-wrapper">
          <div className="btn-wrapper">
            <div className="main-btn main-btn-prev">
              <i className="flaticon-left-arrow-1"></i>
            </div>
            <div className="main-btn main-btn-next">
              <i className="flaticon-next"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Fundraisers */}
      <section className="content-inner-1 section-wrapper1">
        <div className="container">
          <div className="row section-head align-items-center">
            <div className="col-lg-8 col-md-12">
              <h5 className="sub-title">LATEST CAUSES</h5>
              <h2>Trending Fundraisers</h2>
            </div>
            <div className="col-lg-4 col-md-12 text-end d-none d-lg-block">
              <Link className="btn btn-primary" to="/browse-fundraiser">
                View All Causes
              </Link>
            </div>
          </div>
        </div>
        <div className="resize-wrapper">
          <Swiper
            className="recent-blog2"
            slidesPerView={1.2}
            spaceBetween={30}
            breakpoints={{
              575: { slidesPerView: 1.5 },
              767: { slidesPerView: 2.2 },
              1200: { slidesPerView: 3.2 },
              1600: { slidesPerView: 4.2 }
            }}
          >
            {trending.map((c) => (
              <SwiperSlide key={c._id}>
                <TrendingCard campaign={c} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* About Us */}
      <section className="content-inner">
        <div className="container">
          <div className="row about-bx5 align-items-center">
            <div className="col-lg-6 m-b30">
              <div className="dz-about-media">
                <div className="img-wrapper">
                  <img src="/images/about-pic2.jpg" alt="" className="img1" />
                  <a
                    href="https://www.youtube.com/watch?v=bdBG5VO01e0"
                    target="_blank"
                    rel="noreferrer"
                    className="video-btn"
                  >
                    <i className="fa-solid fa-play"></i>
                  </a>
                </div>
                <img src="/images/about-pic3.jpg" alt="" className="img2" />
              </div>
            </div>
            <div className="col-lg-6 m-b30">
              <div className="section-head">
                <h5 className="sub-title">About Us</h5>
                <h2>
                  Help is <br />
                  Our Main Goal
                </h2>
              </div>
              <h4 className="font-weight-500 m-b10">We Need Your Help</h4>
              <p className="m-b20">
                From food and medical care to education and clean water — Akcel connects donors
                directly with the causes that need them most.
              </p>
              <div className="dz-about-info">
                <div className="row">
                  <div className="col-lg-6 col-sm-6">
                    <ul className="list-check-3">
                      <li>Food Donate</li>
                      <li>Medical Care</li>
                      <li>Child Education</li>
                      <li>Children's Charities</li>
                    </ul>
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <ul className="list-check-3">
                      <li>Human Care</li>
                      <li>Pure Water</li>
                      <li>Medical Facilities</li>
                      <li>Pure Education</li>
                    </ul>
                  </div>
                </div>
              </div>
              <Link to="/about-us" className="btn btn-primary">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        className="section-wrapper2 content-inner-2 overlay-black-middle background-luminosity bg-dark"
        style={{
          backgroundImage: "url('/images/large-pic3.jpg')",
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <div className="section-head text-center">
            <h5 className="sub-title">Services</h5>
            <h2 className="title text-white">Why Akcel</h2>
          </div>
          <div className="row justify-content-center">
            {SERVICES.map((text, i) => (
              <div className="col-xl-3 col-lg-4 col-sm-6" key={i}>
                <div className="icon-bx-wraper text-center style-4 transparent m-b30">
                  <div className="icon-bx-sm m-b20">
                    <Link to="/project-categories" className="icon-cell">
                      <i
                        className={
                          [
                            'flaticon-heart',
                            'flaticon-handshake',
                            'flaticon-shield',
                            'flaticon-coins-1',
                            'flaticon-transformation',
                            'flaticon-coin-stack',
                            'flaticon-responsibility',
                            'flaticon-like-1'
                          ][i]
                        }
                        style={{ fontSize: 48, color: 'var(--primary)' }}
                      ></i>
                    </Link>
                  </div>
                  <div className="icon-content">
                    <div className="separator"></div>
                    <p>{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="row justify-content-center mt-0 mt-md-3 mt-xl-5">
            <div className="col-lg-4 col-md-6 m-t30">
              <div className="content-bx style-1 bg-primary text-center">
                <div className="inner-content">
                  <h2 className="title text-white">Newsletter</h2>
                  <p className="text-white">
                    Sign up for our monthly newsletter to get the latest news, volunteer
                    opportunities.
                  </p>
                  <HomeNewsletter />
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 m-t30">
              <div className="content-bx style-1 bg-secondary text-center">
                <div className="inner-content">
                  <div className="icon-lg m-b20">
                    <Link to="/project-categories" className="icon-cell">
                      <i className="flaticon-heart" style={{ fontSize: 64, color: '#141818' }}></i>
                    </Link>
                  </div>
                  <h3 className="title">Want To Help?</h3>
                  <p className="m-b30">
                    Your financial support is very important for our global projects.
                  </p>
                  <Link className="btn btn-primary" to="/become-a-fundraiser">
                    Become A Fundraiser
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 m-t30">
              <div className="content-bx style-1 bg-dark text-center">
                <div className="inner-content">
                  <h2 className="title text-white">
                    <Counter value={stats ? stats.supporters : 0} />+
                  </h2>
                  <p className="m-b30 text-white">
                    Our campaign is powered by contributions from supporters like you
                  </p>
                  <Link className="btn btn-primary" to="/browse-fundraiser">
                    Donate Today
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video box */}
      <section className="content-inner">
        <div className="container">
          <div className="row align-items-center content-bx style-2">
            <div className="col-lg-6 m-b30">
              <div className="dz-media video-bx4 rounded">
                <img src="/images/project-pic13.jpg" alt="" />
                <a
                  href="https://www.youtube.com/watch?v=bdBG5VO01e0"
                  target="_blank"
                  rel="noreferrer"
                  className="vedio-btn"
                >
                  <i className="fa-solid fa-play"></i>
                </a>
              </div>
            </div>
            <div className="col-lg-6 m-b30">
              <div className="inner-content">
                <div className="section-head">
                  <h2 className="title">
                    Save The
                    <br /> Planet For Better Future
                  </h2>
                  <p className="max-w400">
                    Together we fund the ideas and causes that build a better tomorrow.
                  </p>
                </div>
                <Link to="/project-story" className="btn btn-primary">
                  Project Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials + counters */}
      <section
        className="testimonial-wrapper3 content-inner"
        style={{
          backgroundImage: "url('/images/background-bg10.png')",
          backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8 col-sm-8 col-9">
              <div className="section-head">
                <h5 className="sub-title">What people are saying</h5>
                <h2 className="title text-white">Success Stories</h2>
              </div>
            </div>
            <div className="col-md-4 col-sm-4 col-3">
              <div className="swiper-btn float-sm-end m-b40">
                <div className="test-swiper-prev btn-prev text-white">
                  <i className="flaticon-left-arrow-1"></i>
                </div>
                <div className="test-swiper-next btn-next text-white">
                  <i className="flaticon-next"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="resize-wrapper">
          <Swiper
            className="testimonial-swiper3 m-b30"
            modules={[Navigation]}
            navigation={{ prevEl: '.test-swiper-prev', nextEl: '.test-swiper-next' }}
            slidesPerView={1}
            spaceBetween={30}
            breakpoints={{ 991: { slidesPerView: 1.5 }, 1400: { slidesPerView: 2 } }}
          >
            {TESTIMONIALS.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="testimonial-3">
                  <div className="testimonial-media">
                    <img src={t.image} alt="" />
                  </div>
                  <div className="testimonial-content">
                    <h5 className="testimonial-title">
                      Heroes like you helped my son
                      <br /> win his battle.
                    </h5>
                    <p className="testimonial-text">
                      Thanks to hundreds of generous donors on Akcel we could afford the treatment
                      our family needed. We are forever grateful for this community.
                    </p>
                    <div className="testimonial-info">
                      <div className="quotes">
                        <i className="fa-solid fa-quote-left"></i>
                      </div>
                      <div className="clearfix">
                        <h5 className="testimonial-name">{t.name}</h5>
                        <span className="testimonial-position">Community Engagement</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <Link to="/become-a-fundraiser" className="btn btn-primary m-r15 m-b15">
            Start A Fundraiser For Free
          </Link>
          <Link to="/contact-us" className="btn btn-light m-b15">
            Talk To Us
          </Link>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-6 m-b30">
              <div className="counter-style-3 text-center text-white">
                <span className="counter counter-num text-primary">
                  <Counter value={stats ? stats.completedProjects : 0} />
                </span>
                <p className="counter-text m-b0">Completed Projects</p>
              </div>
            </div>
            <div className="col-lg-3 col-6 m-b30">
              <div className="counter-style-3 text-center text-white">
                <span className="counter-num text-primary">
                  <span className="counter">
                    <Counter value={stats ? stats.campaigns : 0} />
                  </span>{' '}
                  +
                </span>
                <p className="counter-text m-b0">Active Campaigns</p>
              </div>
            </div>
            <div className="col-lg-3 col-6 m-b30">
              <div className="counter-style-3 text-center text-white">
                <span className="counter-num text-primary">
                  <span className="counter">
                    <Counter value={stats ? stats.supporters : 0} />
                  </span>
                </span>
                <p className="counter-text m-b0">Total Donations</p>
              </div>
            </div>
            <div className="col-lg-3 col-6 m-b30">
              <div className="counter-style-3 text-center text-white">
                <span className="counter-num text-primary">
                  <Counter value={stats ? stats.totalDonations : 0} formatter={formatINR} />
                </span>
                <p className="counter-text m-b0">Funds Raised</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section className="bg-primary form-wrapper1">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="section-head">
                <h5 className="sub-title text-white">JOIN US</h5>
                <h2 className="title text-white">We Need Your Help</h2>
              </div>
            </div>
            <div className="col-lg-9">
              <form className="dzForm" onSubmit={submitContact}>
                <div className="dzFormMsg">
                  {contactMsg && (
                    <span className={contactMsg.ok ? 'text-white' : 'text-danger'}>
                      {contactMsg.text}
                    </span>
                  )}
                </div>
                <div className="row g-4">
                  <div className="col-md-4 col-sm-6">
                    <input required type="text" className="form-control" placeholder="First Name" value={contactForm.firstName} onChange={setC('firstName')} />
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <input required type="text" className="form-control" placeholder="Last Name" value={contactForm.lastName} onChange={setC('lastName')} />
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <input required type="email" className="form-control" placeholder="Email Address" value={contactForm.email} onChange={setC('email')} />
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <input required type="text" className="form-control" placeholder="Phone Number" value={contactForm.phone} onChange={setC('phone')} />
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <input required type="text" className="form-control" placeholder="Your Message" value={contactForm.message} onChange={setC('message')} />
                  </div>
                  <div className="col-md-4 col-sm-6">
                    <button type="submit" className="btn btn-dark btn-block h-100">
                      Submit Now
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Donate Charity */}
      <section className="content-inner-3">
        <div className="container">
          <div className="section-head text-center m-b30">
            <h2 className="title text-capitalize">
              Donate to charity projects <br />
              around the world
            </h2>
          </div>
          <div className="text-center">
            <Link to="/browse-fundraiser" className="btn btn-primary">
              View All Fundraisers
            </Link>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <div className="clients-wrapper">
        <div className="container">
          <Swiper
            className="clients-swiper"
            modules={[Autoplay]}
            autoplay={{ delay: 2500 }}
            loop
            slidesPerView={2}
            spaceBetween={30}
            breakpoints={{ 575: { slidesPerView: 3 }, 991: { slidesPerView: 5 } }}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <SwiperSlide key={n}>
                <div className="clients-logo">
                  <img className="logo-main" src={`/images/clients-logo-logo${n}.png`} alt="" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

function HomeNewsletter() {
  return (
    <div className="home-newsletter-wrap">
      <SubscribeForm variant="footer" />
    </div>
  );
}

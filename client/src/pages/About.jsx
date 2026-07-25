import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import PageBanner from '../components/PageBanner.jsx';
import Counter from '../components/Counter.jsx';

const TEAM = [
  { img: '/images/team-team1.jpg', name: 'Kaylynn Donin', role: 'Managing Director' },
  { img: '/images/team-team2.jpg', name: 'Jakob Bothman', role: 'District Accounts Analyst' },
  { img: '/images/team-team3.jpg', name: 'Lindsey Botosh', role: 'National Web Assistant' },
  { img: '/images/team-team4.jpg', name: 'Phillip Schleifer', role: 'National Intranet Specialist' }
];

const WHY = [
  { icon: 'flaticon-vr-glasses', title: 'Zero platform fee for fundraisers' },
  { icon: 'flaticon-transformation', title: 'Instant withdrawals to your bank' },
  { icon: 'flaticon-doctor-bag', title: 'Verified medical campaigns' },
  { icon: 'flaticon-open-book', title: 'Transparent donor reporting' }
];

export default function About() {
  return (
    <div className="page-content bg-white">
      <PageBanner title="About Us" image="/images/large-pic1.jpg" />

      {/* Who we are */}
      <section className="content-inner section-wrapper5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="section-head">
                <h5 className="sub-title">Who We Are</h5>
                <h2>Experienced more than 25 Years in Crowdfunding</h2>
                <p className="m-t20">
                  Akcel connects people who care with the causes that matter. Our platform makes it
                  simple to start a fundraiser, share it with the world and receive funds securely.
                </p>
              </div>
              <div className="icon-bx-wraper box-hover style-2 m-b30">
                <div className="icon-lg">
                  <span className="icon-cell">
                    <i className="flaticon-shield"></i>
                  </span>
                </div>
                <div className="icon-content">
                  <h5 className="dz-tilte m-b5 text-capitalize">Trusted Partner</h5>
                  <p>
                    Every campaign is reviewed by our trust &amp; safety team so donors can give
                    with total confidence.
                  </p>
                </div>
              </div>
              <div className="icon-bx-wraper box-hover style-2 m-b30">
                <div className="icon-lg">
                  <span className="icon-cell">
                    <i className="flaticon-responsibility"></i>
                  </span>
                </div>
                <div className="icon-content">
                  <h5 className="dz-tilte m-b5 text-capitalize">Responsibility</h5>
                  <p>
                    Funds are released directly to beneficiaries with complete documentation and
                    transparent reporting.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-5 m-b30">
              <div className="dz-media">
                <img src="/images/slider2-pic1.png" alt="About Akcel" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote band */}
      <section
        className="content-inner-2 overlay-primary-dark about-wrapper2 bg-img-fix"
        style={{
          backgroundImage: "url('/images/large-pic4.jpg')",
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container">
          <div className="about-bx2">
            <div className="row g-0">
              <div className="col-lg-4">
                <div className="dz-media">
                  <img src="/images/about-pic1.jpg" alt="" />
                </div>
              </div>
              <div className="col-lg-8">
                <div className="dz-info">
                  <h2 className="title m-b30 m-md-b20">
                    Fundraising is the gentle art of teaching the joy of giving
                  </h2>
                  <p className="text">
                    Since our first campaign, we have helped thousands of individuals and
                    organisations raise the money they need — from life-saving surgeries to
                    classrooms, disaster relief and community projects.
                  </p>
                  <div className="signature">
                    <img src="/images/about-signature.png" alt="" />
                    <p className="text-dark m-t15 mb-0">William Durant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="content-inner">
        <div className="container">
          <div className="section-head text-center">
            <h5 className="sub-title">CATEGORIES</h5>
            <h2 className="m-b20">Why choose Akcel</h2>
            <p>
              We built Akcel to make giving effortless and fundraising trustworthy — here is what
              sets us apart.
            </p>
          </div>
          <div className="row">
            {WHY.map((w) => (
              <div className="col-lg-6 col-md-12 col-sm-12" key={w.title}>
                <div className="icon-bx-wraper box-hover style-2 m-b30">
                  <div className="icon-lg">
                    <span className="icon-cell">
                      <i className={w.icon}></i>
                    </span>
                  </div>
                  <div className="icon-content">
                    <h5 className="dz-tilte m-b10 text-capitalize">{w.title}</h5>
                    <p>
                      Our platform is designed with donors and fundraisers in mind at every step of
                      the journey.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="content-inner-2 bg-light section-pattren1">
        <div className="container">
          <div className="row about-bx3 align-items-center">
            <div className="col-lg-5">
              <div className="dz-media">
                <img src="/images/main-slider-pic1.png" alt="Our mission" />
              </div>
            </div>
            <div className="col-lg-7 m-b50">
              <div className="section-head">
                <h5 className="sub-title">Our Mission</h5>
                <h2>Change The World for Better Futures</h2>
                <p className="m-t20">
                  We believe everyone deserves access to the resources they need. Our mission is to
                  democratise fundraising and make generosity go further.
                </p>
              </div>
              <div className="row">
                <div className="col-lg-3 col-sm-4 col-6 m-b30">
                  <h2>
                    <span className="counter">
                      <Counter value={4556} />
                    </span>
                  </h2>
                  <span className="counter-text">Total Donor</span>
                </div>
                <div className="col-lg-3 col-sm-4 col-6 m-b30">
                  <h2>
                    <span className="counter">
                      <Counter value={874} />
                    </span>
                  </h2>
                  <span className="counter-text">Volunteer</span>
                </div>
                <div className="col-lg-4 col-sm-4 col-12 m-b30">
                  <h2>
                    ₹{' '}
                    <span className="counter">
                      <Counter value={595234} />
                    </span>
                  </h2>
                  <span className="counter-text">Total Donation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="content-inner-3 section-pattren1">
        <div className="container">
          <div className="section-head text-center">
            <h6 className="sub-title">TEAM MEMBER</h6>
            <h2 className="title">Meet Our Great Member</h2>
            <p>The people working every day to keep Akcel safe, transparent and effective.</p>
          </div>
          <Swiper
            className="team-slider"
            slidesPerView={1}
            spaceBetween={30}
            breakpoints={{ 575: { slidesPerView: 2 }, 991: { slidesPerView: 3 }, 1200: { slidesPerView: 4 } }}
          >
            {TEAM.map((m) => (
              <SwiperSlide key={m.name}>
                <div className="dz-team style-1 m-b30">
                  <div className="dz-media">
                    <a href="#!">
                      <img src={m.img} alt={m.name} />
                    </a>
                    <ul className="team-social">
                      <li><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="fab fa-facebook-f"></a></li>
                      <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="fab fa-instagram"></a></li>
                      <li><a href="https://twitter.com/" target="_blank" rel="noreferrer" className="fab fa-twitter"></a></li>
                    </ul>
                  </div>
                  <div className="dz-content">
                    <h5 className="dz-name">{m.name}</h5>
                    <span className="dz-position text-primary">{m.role}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

    </div>
  );
}

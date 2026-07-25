import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import PageBanner from '../components/PageBanner.jsx';
import { RatingStars } from '../components/CampaignCard.jsx';
import Counter from '../components/Counter.jsx';
import api from '../api.js';

const TESTIMONIALS = [
  { pic: '/images/testimonials-pic1.jpg', name: 'Johan Lee', role: "Joe's Parents" },
  { pic: '/images/testimonials-pic2.jpg', name: 'Lee Jordon', role: "Joe's Parents" },
  { pic: '/images/testimonials-pic3.jpg', name: 'Alex Costa', role: "Joe's Parents" }
];

export default function SuccessStory() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    api.get('/campaigns/success-stories').then((res) => setStories(res.data)).catch(() => {});
  }, []);

  return (
    <div className="page-content bg-white">
      <PageBanner title="Success Project Story" image="/images/large-pic3.jpg" />

      <section className="content-inner-2">
        <div className="container">
          {stories.map((s, i) => (
            <div
              className={`row align-items-center project-bx ${i % 2 === 0 ? 'left' : 'right'} m-b50`}
              key={s._id}
            >
              {i % 2 === 0 && (
                <div className="col-lg-6 col-md-12 m-b30">
                  <div className="dz-media split-box">
                    <img src={s.image} alt={s.title} className="app-1" />
                  </div>
                </div>
              )}
              <div className="col-lg-6 col-md-12 m-b30">
                <h3 className="m-b20">{s.title}</h3>
                <p className="m-b0">{s.excerpt}</p>
                <div className="fund-count m-t20 m-b25">
                  <h2 className="text-primary">
                    ₹{' '}
                    <span className="counter">
                      <Counter value={Math.round(Number(s.totalFunded || s.raisedAmount))} />
                    </span>
                  </h2>
                  <h6>Total funded</h6>
                </div>
                <div className="author-wrappper">
                  <div className="author-media">
                    <img src={s.creator?.avatar} alt={s.creator?.name} />
                  </div>
                  <div className="author-content">
                    <div className="author-head">
                      <h6 className="author-name">{s.creator?.name}</h6>
                      <RatingStars rating={s.creator?.rating} />
                    </div>
                    <ul className="author-meta">
                      <li className="campaign">{s.creator?.campaigns} Campaign</li>
                      <li className="location">{s.creator?.location}</li>
                    </ul>
                  </div>
                </div>
              </div>
              {i % 2 === 1 && (
                <div className="col-lg-6 col-md-12 m-b30">
                  <div className="dz-media split-box">
                    <img src={s.image} alt={s.title} className="app-1" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonial-wrapper1 content-inner-2">
        <div className="section-head text-center">
          <h2 className="title">Testimonials</h2>
          <p>What fundraisers and donors say about their Akcel experience.</p>
        </div>
        <Swiper
          className="testimonial-swiper"
          modules={[Navigation]}
          navigation={{ prevEl: '.test-swiper-prev', nextEl: '.test-swiper-next' }}
          slidesPerView={1}
          spaceBetween={30}
          centeredSlides
          loop
          breakpoints={{ 991: { slidesPerView: 2 } }}
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="testimonial-1">
                <div className="testimonial-text">
                  <p>
                    &ldquo;Raising funds on Akcel was effortless — within weeks our project was
                    fully funded by supporters from around the world. The dashboard, payouts and
                    donor updates all just worked. We could focus entirely on our cause.&rdquo;
                  </p>
                </div>
                <div className="testimonial-details">
                  <div className="testimonial-info">
                    <div className="testimonial-pic">
                      <img src={t.pic} alt={t.name} />
                    </div>
                    <div className="clearfix">
                      <h5 className="testimonial-name">{t.name}</h5>
                      <span className="testimonial-position">{t.role}</span>
                    </div>
                  </div>
                  <div className="testimonial-rating">
                    <RatingStars rating={3} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="swiper-btn container swiper-btn-center-lr">
            <div className="test-swiper-prev btn-prev style-1">
              <i className="fa fa-arrow-left-long"></i>
            </div>
            <div className="test-swiper-next btn-next style-1">
              <i className="fa fa-arrow-right-long"></i>
            </div>
          </div>
        </Swiper>
      </section>

    </div>
  );
}

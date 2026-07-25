import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import PageBanner from '../components/PageBanner.jsx';
import CampaignCard from '../components/CampaignCard.jsx';
import api from '../api.js';

const CATEGORY_TILES = [
  { icon: 'flaticon-vr-glasses', name: 'Technology' },
  { icon: 'flaticon-open-book', name: 'Education' },
  { icon: 'flaticon-video', name: 'Videos' },
  { icon: 'flaticon-doctor-bag', name: 'Medical' },
  { icon: 'flaticon-like-1', name: 'Love' },
  { icon: 'flaticon-transformation', name: 'Design' },
  { icon: 'flaticon-raw-food', name: 'Health' },
  { icon: 'flaticon-coins-1', name: 'Sports' },
  { icon: 'flaticon-responsibility', name: 'Care' },
  { icon: 'flaticon-handshake', name: 'Support' },
  { icon: 'flaticon-coin-stack', name: 'Fashion' },
  { icon: 'flaticon-calendar', name: 'Events' }
];

export default function ProjectCategories() {
  const [recent, setRecent] = useState([]);
  const [counts, setCounts] = useState({});

  useEffect(() => {
    api
      .get('/campaigns', { params: { limit: 6, status: 'active' } })
      .then((res) => setRecent(res.data.campaigns))
      .catch(() => {});
    api
      .get('/campaigns/categories')
      .then((res) =>
        setCounts(Object.fromEntries(res.data.map((c) => [c.name.toLowerCase(), c.count])))
      )
      .catch(() => {});
  }, []);

  return (
    <div className="page-content bg-white">
      <PageBanner title="Project Categories" image="/images/large-pic1.jpg" />

      <div className="content-inner-2">
        <div className="container">
          <div className="row">
            {CATEGORY_TILES.map((cat) => (
              <div className="col-xl-3 col-lg-4 col-sm-6" key={cat.name}>
                <div className="icon-bx-wraper style-1 m-b30">
                  <div className="icon-lg m-b30">
                    <Link to={`/browse-fundraiser`} className="icon-cell">
                      <i className={cat.icon}></i>
                    </Link>
                  </div>
                  <div className="icon-content">
                    <h5 className="dz-tilte m-b5 text-capitalize">
                      <Link to="/browse-fundraiser">{cat.name}</Link>
                    </h5>
                    <p>
                      {counts[cat.name.toLowerCase()]
                        ? `${counts[cat.name.toLowerCase()]} active fundraisers in this category`
                        : 'Discover fundraisers looking for your support'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <section className="content-inner-2 overflow-hidden">
        <div className="container">
          <div className="section-head text-center">
            <h2>Recent Projects</h2>
            <p>The newest fundraisers on Akcel — fund the projects that speak to you.</p>
          </div>
          <Swiper
            className="recent-blog"
            slidesPerView={1}
            spaceBetween={30}
            breakpoints={{ 767: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
          >
            {recent.map((c) => (
              <SwiperSlide key={c._id}>
                <CampaignCard campaign={c} footer="fund" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

    </div>
  );
}

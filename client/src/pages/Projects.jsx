import { useEffect, useMemo, useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import CampaignCard from '../components/CampaignCard.jsx';
import api from '../api.js';

const FILTERS = ['All Projects', 'Technology', 'Medical', 'Business', 'Fashion'];

export default function Projects() {
  const [campaigns, setCampaigns] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('All Projects');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [searchCat, setSearchCat] = useState('All Category');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/campaigns/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const category =
      filter !== 'All Projects' ? filter : searchCat !== 'All Category' ? searchCat : undefined;
    api
      .get('/campaigns', { params: { limit: 24, sort, search, category, status: 'active' } })
      .then((res) => setCampaigns(res.data.campaigns))
      .finally(() => setLoading(false));
  }, [filter, sort, search, searchCat]);

  const popular = useMemo(() => ['Technology', 'Charity', 'Health', 'Medical'], []);

  return (
    <div className="page-content bg-white">
      <PageBanner title="Project" image="/images/large-pic6.jpg" />

      {/* Find Wrapper */}
      <div className="find-bx-wrapper">
        <div className="container">
          <div className="find-bx bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearch(searchInput);
              }}
            >
              <div className="row align-items-center">
                <div className="col-lg-3 col-md-4">
                  <div className="input-group">
                    <select
                      className="form-select"
                      value={searchCat}
                      onChange={(e) => setSearchCat(e.target.value)}
                    >
                      <option>All Category</option>
                      {categories.map((c) => (
                        <option key={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-lg-9 col-md-8">
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Find Projects"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                    />
                    <div className="input-group-prepend">
                      <button className="btn" type="submit">
                        <i className="las la-search"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="tag-list">
            <span className="title text-black">Popular Search:</span>
            {popular.map((t, i) => (
              <a
                href="#!"
                key={t}
                onClick={(e) => {
                  e.preventDefault();
                  setSearchInput(t);
                  setSearch(t);
                }}
              >
                {t}
                {i < popular.length - 1 ? ',' : ''}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <section className="content-inner-2">
        <div className="container">
          <div className="row m-b30">
            <div className="col-xl-10 col-lg-9">
              <div className="site-filters style-1 clearfix">
                <ul className="filters">
                  {FILTERS.map((f) => (
                    <li className={`btn ${filter === f ? 'active' : ''}`} key={f}>
                      <a
                        href="#!"
                        onClick={(e) => {
                          e.preventDefault();
                          setFilter(f);
                        }}
                      >
                        {f}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 text-start text-lg-end m-b20">
              <select className="form-select style-1" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>
          <div className="clearfix">
            <ul id="masonry" className="row" style={{ listStyle: 'none', padding: 0 }}>
              {campaigns.map((c) => (
                <li className="card-container col-xl-4 col-lg-6 col-md-6 col-sm-12 m-b30" key={c._id}>
                  <CampaignCard campaign={c} />
                </li>
              ))}
            </ul>
            {!loading && campaigns.length === 0 && <p>No projects found.</p>}
          </div>
        </div>
      </section>

    </div>
  );
}

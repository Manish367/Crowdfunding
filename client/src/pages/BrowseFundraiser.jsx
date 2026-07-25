import { useEffect, useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import CampaignCard from '../components/CampaignCard.jsx';
import api from '../api.js';

const TAGS = ['Education', 'Medical', 'Technology', 'Health', 'Business', 'Fashion', 'Community'];

export default function BrowseFundraiser() {
  const [campaigns, setCampaigns] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/campaigns/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .get('/campaigns', { params: { page, limit: 6, search, category, sort, status: 'active' } })
      .then((res) => {
        setCampaigns(res.data.campaigns);
        setTotal(res.data.total);
        setPages(res.data.pages);
      })
      .finally(() => setLoading(false));
  }, [page, search, category, sort]);

  const pick = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="page-content bg-white">
      <PageBanner title="Browse Fundraiser" image="/images/large-pic2.jpg" />

      <div className="content-inner-2">
        <div className="container">
          <div className="row reverse-sidebar">
            <div className="col-xl-4 col-lg-4">
              <aside className="side-bar sticky-top right">
                <div className="widget style-1">
                  <div className="widget-title">
                    <h4 className="title">Search</h4>
                  </div>
                  <div className="search-bx">
                    <form
                      role="search"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSearch(searchInput);
                        setPage(1);
                      }}
                    >
                      <div className="input-group">
                        <input
                          className="form-control"
                          placeholder="Search Here..."
                          type="text"
                          value={searchInput}
                          onChange={(e) => setSearchInput(e.target.value)}
                        />
                        <span className="input-group-btn">
                          <button type="submit" className="btn btn-primary sharp radius-no">
                            <i className="la la-search scale3"></i>
                          </button>
                        </span>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="widget style-1 widget_categories">
                  <div className="widget-title">
                    <h4 className="title">Category</h4>
                  </div>
                  <ul>
                    <li className="cat-item">
                      <a
                        href="#!"
                        onClick={(e) => {
                          e.preventDefault();
                          pick('All');
                        }}
                        style={category === 'All' ? { color: 'var(--primary)' } : undefined}
                      >
                        All Categories
                      </a>
                    </li>
                    {categories.map((c) => (
                      <li className="cat-item" key={c.name}>
                        <a
                          href="#!"
                          onClick={(e) => {
                            e.preventDefault();
                            pick(c.name);
                          }}
                          style={category === c.name ? { color: 'var(--primary)' } : undefined}
                        >
                          {c.name} ({c.count})
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="widget style-1 widget_tag_cloud">
                  <div className="widget-title">
                    <h4 className="title">Popular Tags</h4>
                  </div>
                  <div className="tagcloud">
                    {TAGS.map((t) => (
                      <a
                        href="#!"
                        key={t}
                        onClick={(e) => {
                          e.preventDefault();
                          setSearchInput(t);
                          setSearch(t);
                          setPage(1);
                        }}
                      >
                        {t}
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
            <div className="col-xl-8 col-lg-8 m-b50">
              <div className="row align-items-center">
                <div className="col-md-9 col-sm-8 mb-3 mb-sm-4">
                  <h4 className="m-b0">
                    {loading ? 'Loading...' : `${total} Projects Found`}
                  </h4>
                </div>
                <div className="col-md-3 col-sm-4 m-b30">
                  <select
                    className="form-select style-1"
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                  </select>
                </div>
              </div>
              <div className="row">
                {campaigns.map((c) => (
                  <div className="col-xl-6 m-b30" key={c._id}>
                    <CampaignCard campaign={c} />
                  </div>
                ))}
                {!loading && campaigns.length === 0 && (
                  <div className="col-12">
                    <p>No fundraisers match your filters.</p>
                  </div>
                )}
              </div>
              {pages > 1 && (
                <div className="row">
                  <div className="col-12 m-sm-t0 m-t30">
                    <nav aria-label="Pagination" className="pagination-bx">
                      <div className="page-item">
                        <a
                          className="page-link prev"
                          href="#!"
                          onClick={(e) => {
                            e.preventDefault();
                            setPage((p) => Math.max(1, p - 1));
                          }}
                        >
                          <i className="fas fa-chevron-left"></i>
                        </a>
                      </div>
                      <ul className="pagination">
                        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                          <li className="page-item" key={n}>
                            <a
                              className={`page-link ${n === page ? 'active' : ''}`}
                              href="#!"
                              onClick={(e) => {
                                e.preventDefault();
                                setPage(n);
                              }}
                            >
                              {n}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <div className="page-item">
                        <a
                          className="page-link next"
                          href="#!"
                          onClick={(e) => {
                            e.preventDefault();
                            setPage((p) => Math.min(pages, p + 1));
                          }}
                        >
                          <i className="fas fa-chevron-right"></i>
                        </a>
                      </div>
                    </nav>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

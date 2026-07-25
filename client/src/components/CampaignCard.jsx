import { Link } from 'react-router-dom';
import { formatINR } from '../api.js';
import { useDonate } from '../context/DonateContext.jsx';

export function RatingStars({ rating = 3 }) {
  return (
    <ul className="rating-list">
      {[1, 2, 3, 4, 5].map((i) => (
        <li key={i}>
          <i className={`fa fa-star ${i > rating ? 'gray-light' : ''}`}></i>
        </li>
      ))}
    </ul>
  );
}

/* "style-2" card used on Browse Fundraiser / Project / Categories pages */
export default function CampaignCard({ campaign, footer = 'author' }) {
  const { setCampaign } = useDonate();
  const detail = `/fundraiser/${campaign.slug || campaign._id}`;

  return (
    <div className="dz-card style-2 overlay-skew">
      <div className="dz-media">
        <Link to={detail}>
          <img src={campaign.image} alt={campaign.title} />
        </Link>
      </div>
      <div className="dz-info">
        <ul className="dz-category">
          <li>
            <a href="#!">{campaign.category?.toUpperCase()}</a>
          </li>
        </ul>
        <h5 className="dz-title">
          <Link to={detail}>{campaign.title}</Link>
        </h5>
        <div className="progress-bx style-1">
          <div className="progress">
            <div
              className="progress-bar progress-bar-secondary progress-bar-striped progress-bar-animated"
              role="progressbar"
              aria-valuenow={campaign.percent}
              aria-valuemin="0"
              aria-valuemax="100"
              style={{ width: `${campaign.percent}%` }}
            ></div>
          </div>
          <ul className="progress-tag">
            <li className="raised">
              <i className="las la-coins"></i>{' '}
              <span>Total Raised {formatINR(campaign.raisedAmount)}</span>
            </li>
            <li className="goal">
              <i className="lar la-calendar"></i> <span>{campaign.daysLeft} Days left</span>
            </li>
          </ul>
        </div>
        {footer === 'fund' ? (
          <div className="footer-bottom d-flex">
            <a
              href="#!"
              className="btn btn-sm btn-secondary btn-rounded me-3 bookmark-btn"
              data-bs-toggle="modal"
              data-bs-target="#modalDonate"
              onClick={() => setCampaign(campaign)}
            >
              <i className="flaticon-like"></i>
            </a>
            <Link to={detail} className="btn btn-primary btn-rounded btn-block">
              Fund This Project
            </Link>
          </div>
        ) : (
          <div className="author-wrappper">
            <div className="author-media">
              <img src={campaign.creator?.avatar} alt={campaign.creator?.name} />
            </div>
            <div className="author-content">
              <div className="author-head">
                <h6 className="author-name">{campaign.creator?.name}</h6>
                <RatingStars rating={campaign.creator?.rating} />
              </div>
              <ul className="author-meta">
                <li className="campaign">{campaign.creator?.campaigns} Campaign</li>
                <li className="location">{campaign.creator?.location}</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* "style-5" card used in the home page Trending Fundraisers slider */
export function TrendingCard({ campaign }) {
  const detail = `/fundraiser/${campaign.slug || campaign._id}`;
  return (
    <div className="dz-card style-5">
      <div className="dz-media">
        <Link to={detail}>
          <img src={campaign.image} alt={campaign.title} />
        </Link>
      </div>
      <div className="dz-info">
        <ul className="dz-category">
          <li>
            <a href="#!">{campaign.category?.toUpperCase()}</a>
          </li>
        </ul>
        <h5 className="dz-title">
          <Link to={detail}>{campaign.title}</Link>
        </h5>
        <ul className="dz-meta">
          <li className="author-wrappper author-wrappper-sm mt-0">
            <div className="author-media">
              <img src={campaign.creator?.avatar} alt={campaign.creator?.name} />
            </div>
            <span>{campaign.creator?.name}</span>
          </li>
          <li className="dz-date">
            <i className="fa-solid fa-calendar"></i>
            <span>{campaign.daysLeft} Days left</span>
          </li>
        </ul>
        <p>{campaign.excerpt}</p>
        <div className="progress-bx style-2">
          <div className="progress">
            <div
              className="progress-bar progress-bar-primary"
              role="progressbar"
              aria-valuenow={campaign.percent}
              aria-valuemin="0"
              aria-valuemax="100"
              style={{ width: `${campaign.percent}%` }}
            >
              <span className="progress-value">{campaign.percent}%</span>
            </div>
          </div>
          <ul className="progress-tag">
            <li className="raised">
              Raised: <span className="text-primary">{formatINR(campaign.raisedAmount)}</span>
            </li>
            <li className="goal">
              Goal: <span className="text-primary">{formatINR(campaign.goalAmount)}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

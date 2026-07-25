import { Link } from 'react-router-dom';

export default function PageBanner({ title, image = '/images/large-pic1.jpg' }) {
  return (
    <div
      className="dz-bnr-inr dz-bnr-inr-sm style-1 text-center overlay-primary-dark"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div className="container">
        <div className="dz-bnr-inr-entry">
          <h1>{title}</h1>
          <nav aria-label="breadcrumb" className="breadcrumb-row">
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {title}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

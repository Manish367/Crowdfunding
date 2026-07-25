import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs } from 'swiper/modules';
import PageBanner from '../components/PageBanner.jsx';
import api, { formatINR } from '../api.js';
import { useDonate } from '../context/DonateContext.jsx';

export default function FundraiserDetail() {
  const { id } = useParams();
  const { setCampaign } = useDonate();
  const [data, setData] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' });
  const [commentMsg, setCommentMsg] = useState(null);

  const load = () => {
    api
      .get(`/campaigns/${id}`)
      .then((res) => setData(res.data))
      .catch(() => setData({ notFound: true }));
  };

  useEffect(load, [id]);

  if (!data) {
    return (
      <div className="page-content bg-white">
        <PageBanner title="Fundraiser Detail" image="/images/large-pic5.jpg" />
        <div className="container content-inner-2 text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }
  if (data.notFound) {
    return (
      <div className="page-content bg-white">
        <PageBanner title="Fundraiser Detail" image="/images/large-pic5.jpg" />
        <div className="container content-inner-2 text-center">
          <p>Campaign not found.</p>
        </div>
      </div>
    );
  }

  const { campaign, topDonors, comments } = data;
  const gallery = campaign.gallery?.length ? campaign.gallery : [campaign.image];
  const roots = comments.filter((c) => !c.parent);
  const childrenOf = (pid) => comments.filter((c) => c.parent === pid);

  const submitComment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/campaigns/${campaign._id}/comments`, commentForm);
      setCommentForm({ name: '', email: '', content: '' });
      setCommentMsg({ ok: true, text: 'Comment posted!' });
      load();
    } catch (err) {
      setCommentMsg({ ok: false, text: err.response?.data?.message || 'Failed to post comment' });
    }
  };

  const share = (network) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Support "${campaign.title}" on Akcel`);
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`
    };
    window.open(links[network], '_blank', 'noopener,width=600,height=500');
  };

  return (
    <div className="page-content bg-white">
      <PageBanner title="Fundraiser Detail" image="/images/large-pic5.jpg" />

      <section className="content-inner-2">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-8 m-b30">
              <div className="fundraiser-single">
                <div className="swiper fundraiser-gallery-wrapper">
                  <Swiper
                    className="fundraiser-gallery-swiper"
                    modules={[Navigation, Thumbs]}
                    navigation={{
                      prevEl: '.fundraiser-gallery-prev',
                      nextEl: '.fundraiser-gallery-next'
                    }}
                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                    spaceBetween={10}
                  >
                    {gallery.map((img) => (
                      <SwiperSlide key={img}>
                        <div className="dz-media">
                          <img src={img} alt="" />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                  <div className="btn-wrapper" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="fundraiser-gallery-prev btn-prev" style={{ cursor: 'pointer' }}>
                      <i className="fa fa-arrow-left-long"></i>
                    </div>
                    <div className="fundraiser-gallery-next btn-next" style={{ cursor: 'pointer' }}>
                      <i className="fa fa-arrow-right-long"></i>
                    </div>
                  </div>
                  <Swiper
                    className="fundraiser-gallery-thumb"
                    onSwiper={setThumbsSwiper}
                    slidesPerView={4}
                    spaceBetween={10}
                    watchSlidesProgress
                  >
                    {gallery.map((img) => (
                      <SwiperSlide key={img}>
                        <div className="dz-media" style={{ cursor: 'pointer' }}>
                          <img src={img} alt="" />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                <h2 className="title">{campaign.title}</h2>
                {campaign.story.split('\n\n').map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                <h5>About the Fundraiser</h5>
                <p>
                  Started by <strong>{campaign.creator?.name}</strong>
                  {campaign.creator?.location ? ` from ${campaign.creator.location}` : ''} — this
                  campaign is part of the {campaign.category} category on Akcel.
                </p>

                <ul className="fundraiser-bottom">
                  <li>
                    <a
                      href="#!"
                      className="btn btn-primary btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#modalDonate"
                      onClick={() => setCampaign(campaign)}
                    >
                      <i className="flaticon-like me-2"></i> Donate Now
                    </a>
                  </li>
                  <li>
                    <a href="#!" onClick={(e) => { e.preventDefault(); share('facebook'); }} className="btn facebook btn-primary btn-sm">
                      <i className="fa-brands fa-facebook-square me-2"></i> Spread The World
                    </a>
                  </li>
                  <li>
                    <a href="#!" onClick={(e) => { e.preventDefault(); share('whatsapp'); }} className="btn whatsapp btn-primary btn-sm">
                      <i className="fa-brands fa-whatsapp me-2"></i>Share
                    </a>
                  </li>
                </ul>
              </div>

              {/* Refer widget */}
              <div className="widget style-1 widget_refer">
                <div className="widget-title">
                  <h4 className="title">Refer a Friend</h4>
                </div>
                <p>
                  In need of funds for medical treatment or know someone who might be? Share the
                  details and Akcel will get in touch with.
                </p>
                <a
                  href="#!"
                  className="btn btn-outline-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#modalRefer"
                  onClick={() => setCampaign(campaign)}
                >
                  Refer Now
                </a>
              </div>

              {/* Comments */}
              <div className="clear" id="comment-list">
                <div className="comments-area" id="comments">
                  <div className="widget-title style-1">
                    <h4 className="title">Comments ({comments.length})</h4>
                  </div>
                  <div className="clearfix">
                    <ol className="comment-list">
                      {roots.map((c) => (
                        <li className="comment" key={c._id}>
                          <div className="comment-body">
                            <div className="comment-author vcard">
                              <img className="avatar photo" src={c.avatar} alt="" />
                              <cite className="fn">{c.name}</cite>
                            </div>
                            <p>{c.content}</p>
                          </div>
                          {childrenOf(c._id).length > 0 && (
                            <ol className="children">
                              {childrenOf(c._id).map((r) => (
                                <li className="comment odd parent" key={r._id}>
                                  <div className="comment-body">
                                    <div className="comment-author vcard">
                                      <img className="avatar photo" src={r.avatar} alt="" />
                                      <cite className="fn">{r.name}</cite>
                                    </div>
                                    <p>{r.content}</p>
                                  </div>
                                </li>
                              ))}
                            </ol>
                          )}
                        </li>
                      ))}
                    </ol>

                    <div className="comment-respond" id="respond">
                      <div className="widget-title style-1">
                        <h4 className="title" id="reply-title">
                          Leave Your Comment
                        </h4>
                      </div>
                      <form className="comment-form" onSubmit={submitComment}>
                        <p className="comment-form-author">
                          <label htmlFor="author">
                            Name <span className="required">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Author"
                            id="author"
                            required
                            value={commentForm.name}
                            onChange={(e) => setCommentForm((f) => ({ ...f, name: e.target.value }))}
                          />
                        </p>
                        <p className="comment-form-email">
                          <label htmlFor="email">
                            Email <span className="required">*</span>
                          </label>
                          <input
                            type="email"
                            placeholder="Email"
                            id="email"
                            required
                            value={commentForm.email}
                            onChange={(e) => setCommentForm((f) => ({ ...f, email: e.target.value }))}
                          />
                        </p>
                        <p className="comment-form-comment">
                          <label htmlFor="comment">Comment</label>
                          <textarea
                            rows="8"
                            placeholder="Comment"
                            id="comment"
                            required
                            value={commentForm.content}
                            onChange={(e) =>
                              setCommentForm((f) => ({ ...f, content: e.target.value }))
                            }
                          ></textarea>
                        </p>
                        {commentMsg && (
                          <p className={commentMsg.ok ? 'text-success' : 'text-danger'}>
                            {commentMsg.text}
                          </p>
                        )}
                        <p className="form-submit">
                          <button type="submit" className="btn btn-primary" id="submit">
                            SUBMIT
                          </button>
                        </p>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-xl-4 col-lg-4">
              <aside className="side-bar sticky-top">
                <div className="widget style-1 widget_donate">
                  <a
                    href="#!"
                    className="btn btn-donate btn-primary w-100"
                    data-bs-toggle="modal"
                    data-bs-target="#modalDonate"
                    onClick={() => setCampaign(campaign)}
                  >
                    <i className="flaticon-like me-3"></i> Donate Now
                  </a>
                  <div className="tagcloud">
                    {['Cards', 'Net Banking', 'UPI'].map((t) => (
                      <a
                        key={t}
                        href="#!"
                        data-bs-toggle="modal"
                        data-bs-target="#modalDonate"
                        onClick={() => setCampaign(campaign)}
                      >
                        {t}
                      </a>
                    ))}
                  </div>
                  <a
                    href="#!"
                    onClick={(e) => {
                      e.preventDefault();
                      share('facebook');
                    }}
                    className="btn btn-primary facebook w-100 btn-bottom"
                  >
                    <i className="fa-brands fa-facebook-square me-2"></i> Spread The World
                  </a>
                </div>

                <div className="widget style-1 widget_fund">
                  <h3 className="title">{formatINR(campaign.raisedAmount)}</h3>
                  <p>
                    raised of <span>{formatINR(campaign.goalAmount)}</span> goal
                  </p>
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
                  </div>
                  <ul className="detail">
                    <li className="d-flex">
                      <h5>{campaign.supporters}</h5>
                      <span className="ms-2">supporters</span>
                    </li>
                    <li className="d-flex">
                      <h5>{campaign.daysLeft}</h5>
                      <span className="ms-2">days left</span>
                    </li>
                  </ul>
                </div>

                {campaign.team?.length > 0 && (
                  <div className="widget style-1 widget_avatar">
                    <div className="widget-title">
                      <h5 className="title">Fundraising Team</h5>
                    </div>
                    <div className="avatar-wrapper">
                      {campaign.team.map((m) => (
                        <div className="avatar-item" key={m.name}>
                          <div className="avatar-media">
                            <img src={m.avatar} alt={m.name} />
                          </div>
                          <div className="avatar-info">
                            <h6 className="title">
                              <a href="#!">{m.name}</a>
                            </h6>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {topDonors.length > 0 && (
                  <div className="widget style-1 widget_avatar">
                    <div className="widget-title">
                      <h5 className="title">Top Donors</h5>
                    </div>
                    <div className="avatar-wrapper">
                      {topDonors.map((d) => (
                        <div className="avatar-item" key={d._id}>
                          <div className="avatar-media">
                            <img src={d.avatar} alt={d.name} />
                          </div>
                          <div className="avatar-info">
                            <h6 className="title">
                              <a href="#!">{d.name}</a>
                            </h6>
                            <span className="donors-item">{formatINR(d.amount)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

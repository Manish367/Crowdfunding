import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import PageBanner from '../components/PageBanner.jsx';
import api from '../api.js';

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api.post('/contact', form);
      setMsg({ ok: true, text: res.data.message });
      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setMsg({ ok: false, text: err.response?.data?.message || 'Something went wrong' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-content bg-white">
      <PageBanner title="Contact Us" image="/images/large-pic1.jpg" />

      {/* Icon boxes */}
      <section className="content-inner-1 bg-light section-pattren1">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 m-b20">
              <div className="icon-bx-wraper box-hover style-3">
                <div className="icon-lg">
                  <span className="icon-cell">
                    <i className="flaticon-phone-call-1"></i>
                  </span>
                </div>
                <div className="icon-content">
                  <h5 className="dz-tilte m-b5 text-capitalize">Call Us</h5>
                  <span>+91 8730807180</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 m-b20">
              <div className="icon-bx-wraper box-hover style-3">
                <div className="icon-lg">
                  <span className="icon-cell">
                    <i className="flaticon-email"></i>
                  </span>
                </div>
                <div className="icon-content">
                  <h5 className="dz-tilte m-b5 text-capitalize">Mail</h5>
                  <span>support@akcel.com</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 m-b20">
              <div className="icon-bx-wraper box-hover style-3">
                <div className="icon-md">
                  <span className="icon-cell">
                    <i className="flaticon-pin"></i>
                  </span>
                </div>
                <div className="icon-content">
                  <h5 className="dz-tilte m-b5 text-capitalize">Our Address</h5>
                  <span>140307, Jhanjeri, Mohali, Punjab, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map + form */}
      <section className="content-inner map-wrapper1">
        <div className="container-fluid">
          <div className="map-iframe style-1">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14448.884443175983!2d75.81853095!3d25.128214449999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f835fcc2a9e43%3A0x69e74069e551d77d!2sRajasthan%20Technical%20University%2C%20Kota!5e0!3m2!1sen!2sin!4v1645506412870!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
          <div className="row justify-content-end">
            <div className="col-xl-6 col-lg-8 col-sm-12">
              <div className="contact-info form-wrapper style-1">
                <h2 className="title">Write us a message</h2>
                <div className="contact-area">
                  <form className="dz-form dzForm contact-bx" onSubmit={submit}>
                    <div className="dzFormMsg">
                      {msg && (
                        <div className={`alert ${msg.ok ? 'alert-success' : 'alert-danger'} py-2`}>
                          {msg.text}
                        </div>
                      )}
                    </div>
                    <div className="row sp15">
                      <div className="col-md-6">
                        <label className="form-label">First Name</label>
                        <div className="input-group">
                          <input required type="text" className="form-control" placeholder="John" value={form.firstName} onChange={set('firstName')} />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Last Name</label>
                        <div className="input-group">
                          <input type="text" className="form-control" placeholder="Deo" value={form.lastName} onChange={set('lastName')} />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email address</label>
                        <div className="input-group">
                          <input required type="email" className="form-control" placeholder="info@example.com" value={form.email} onChange={set('email')} />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Phone Number</label>
                        <div className="input-group">
                          <input type="tel" className="form-control" placeholder="987 654 3210" value={form.phone} onChange={set('phone')} />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <label className="form-label">Message</label>
                        <div className="input-group">
                          <textarea rows="5" required className="form-control" placeholder="Dear Sir/Madam" value={form.message} onChange={set('message')}></textarea>
                        </div>
                      </div>
                      <div className="col-md-12">
                        <button type="submit" disabled={busy} className="btn btn-secondary">
                          {busy ? 'Sending...' : 'Submit Now'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="clients-wrapper p-0">
        <div className="container">
          <div className="section-head text-center">
            <h3 className="title">Our Partnership</h3>
          </div>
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
      </section>

    </div>
  );
}

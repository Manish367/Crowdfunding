import { useState } from 'react';
import api from '../../api.js';
import { useDonate } from '../../context/DonateContext.jsx';

export default function ReferModal() {
  const { campaign } = useDonate();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [result, setResult] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/referrals', { ...form, campaign: campaign?._id });
      setResult({ ok: true, text: res.data.message });
      setForm({ name: '', email: '', phone: '' });
    } catch (err) {
      setResult({ ok: false, text: err.response?.data?.message || 'Something went wrong' });
    }
  };

  return (
    <div
      className="modal fade modal-wrapper"
      id="modalRefer"
      tabIndex="-1"
      aria-labelledby="modalRefer"
      aria-hidden="true"
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Refer a Friend</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
              <i className="flaticon-close"></i>
            </button>
          </div>
          <div className="modal-body">
            <form className="dz-form contact-bx" onSubmit={submit}>
              <div className="form-group style-1 align-items-center">
                <label className="form-label">Name</label>
                <div className="input-group">
                  <input required type="text" className="form-control" placeholder="Jakob Bothman" value={form.name} onChange={set('name')} />
                </div>
              </div>
              <div className="form-group style-1 align-items-center">
                <label className="form-label">Email address</label>
                <div className="input-group">
                  <input required type="email" className="form-control" placeholder="marseloque@mail.com" value={form.email} onChange={set('email')} />
                </div>
              </div>
              <div className="form-group style-1 align-items-center">
                <label className="form-label">Phone Number</label>
                <div className="input-group">
                  <input type="tel" className="form-control" placeholder="Phone Number" value={form.phone} onChange={set('phone')} />
                </div>
              </div>
              {result && (
                <div className={`alert ${result.ok ? 'alert-success' : 'alert-danger'} py-2`}>
                  {result.text}
                </div>
              )}
              <div className="form-group mb-0 text-center">
                <button type="submit" className="btn btn-primary">
                  Refer Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

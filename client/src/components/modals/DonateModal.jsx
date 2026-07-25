import { useEffect, useState } from 'react';
import api, { formatINR } from '../../api.js';
import { useDonate } from '../../context/DonateContext.jsx';

const PRESETS = [500, 1000, 2000, 5000];

export default function DonateModal() {
  const { campaign, setCampaign } = useDonate();
  const [fallback, setFallback] = useState(null);
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', pancard: '' });
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  /* When opened without a specific campaign (navbar button) donate to the
     top featured campaign. */
  useEffect(() => {
    api
      .get('/campaigns', { params: { featured: 'true', limit: 1 } })
      .then((res) => setFallback(res.data.campaigns[0] || null))
      .catch(() => {});
  }, []);

  const target = campaign || fallback;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!target) return;
    setBusy(true);
    setResult(null);
    try {
      const value = custom ? Number(custom) : amount;
      const res = await api.post(`/campaigns/${target._id}/donations`, { ...form, amount: value });
      setResult({
        ok: true,
        text: `Thank you! ${formatINR(res.data.donation.amount)} donated to "${target.title}".`
      });
      setForm({ name: '', email: '', phone: '', address: '', pancard: '' });
      setCustom('');
    } catch (err) {
      setResult({ ok: false, text: err.response?.data?.message || 'Donation failed' });
    } finally {
      setBusy(false);
    }
  };

  /* Reset per-campaign state when the modal fully closes */
  useEffect(() => {
    const el = document.getElementById('modalDonate');
    if (!el) return;
    const onHidden = () => {
      setResult(null);
      setCampaign(null);
    };
    el.addEventListener('hidden.bs.modal', onHidden);
    return () => el.removeEventListener('hidden.bs.modal', onHidden);
  }, [setCampaign]);

  return (
    <div
      className="modal fade modal-wrapper"
      id="modalDonate"
      tabIndex="-1"
      aria-labelledby="modalDonate"
      aria-hidden="true"
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Choose a donation amount</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
              <i className="flaticon-close"></i>
            </button>
          </div>
          <div className="modal-body">
            {target && (
              <p className="m-b15">
                Donating to: <strong>{target.title}</strong>
              </p>
            )}
            <form onSubmit={submit}>
              <div className="row">
                <div className="col-lg-12">
                  <div className="tag-donate style-1">
                    {PRESETS.map((p) => (
                      <div className="donate-categories" key={p}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="donateAmount"
                            id={`donate-${p}`}
                            checked={!custom && amount === p}
                            onChange={() => {
                              setAmount(p);
                              setCustom('');
                            }}
                          />
                          <label className="form-check-label" htmlFor={`donate-${p}`}>
                            ₹{p}
                          </label>
                        </div>
                      </div>
                    ))}
                    <p>
                      Most Donors donate approx <span>₹1000</span> to this Fundraiser
                    </p>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Other Amount</label>
                    <div className="input-group">
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        placeholder="Other Amount"
                        value={custom}
                        onChange={(e) => setCustom(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <div className="input-group">
                      <input required type="text" className="form-control" placeholder="Jakob Bothman" value={form.name} onChange={set('name')} />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Email address</label>
                    <div className="input-group">
                      <input required type="email" className="form-control" placeholder="info@mail.com" value={form.email} onChange={set('email')} />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <div className="input-group">
                      <input type="tel" className="form-control" placeholder="Phone Number" value={form.phone} onChange={set('phone')} />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <div className="input-group">
                      <input type="text" className="form-control" placeholder="Address" value={form.address} onChange={set('address')} />
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="form-group">
                    <label className="form-label">Pancard</label>
                    <div className="input-group">
                      <input type="text" className="form-control" placeholder="Pancard" value={form.pancard} onChange={set('pancard')} />
                    </div>
                  </div>
                </div>
                {result && (
                  <div className="col-lg-12">
                    <div className={`alert ${result.ok ? 'alert-success' : 'alert-danger'} py-2`}>
                      {result.text}
                    </div>
                  </div>
                )}
                <div className="col-lg-12">
                  <div className="form-group mb-0 text-center">
                    <button type="submit" disabled={busy || !target} className="btn btn-primary btn-block">
                      {busy ? 'Processing...' : 'Proceed To Pay'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

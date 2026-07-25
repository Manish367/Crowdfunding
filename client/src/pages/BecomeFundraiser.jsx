import { useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import api from '../api.js';

const CATEGORIES = [
  'Animals', 'Business', 'Community', 'Creative', 'Education', 'Emergencies', 'Environment',
  'Events', 'Faith', 'Family', 'Funeral & Memorial', 'Medical', 'Other', 'Sports', 'Travel'
];
const COUNTRIES = ['India', 'United Kingdom', 'United State Of America', 'Japan', 'England', 'Russia'];

export default function BecomeFundraiser() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    country: 'India',
    postcode: '',
    categories: [],
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    targetAmount: '',
    patient: { name: '', phone: '', condition: 'Does Not Require Hospitalisation', age: '40 Years', city: '' }
  });
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setPatient = (k) => (e) =>
    setForm((f) => ({ ...f, patient: { ...f.patient, [k]: e.target.value } }));

  const toggleCategory = (cat) =>
    setForm((f) => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat]
    }));

  const canNext = () => {
    if (step === 1) return form.firstName && form.email;
    return true;
  };

  const submit = async () => {
    setBusy(true);
    setResult(null);
    try {
      const res = await api.post('/fundraisers', {
        ...form,
        targetAmount: Number(form.targetAmount) || 0
      });
      setResult({ ok: true, text: res.data.message });
      setStep(4);
    } catch (err) {
      setResult({ ok: false, text: err.response?.data?.message || 'Submission failed' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-content bg-white">
      <PageBanner title="Become A Fundraiser" image="/images/large-pic3.jpg" />

      <section
        className="content-inner-1 section-pattren1 overlay-white-dark"
        style={{
          backgroundImage: "url('/images/large-pic4.jpg')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="form-wrapper overflow-hidden" style={{ background: '#fff', padding: 30, borderRadius: 10, boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
                <div className="form-wizard">
                  <ul className="nav nav-wizard" style={{ display: 'flex', gap: 10, marginBottom: 30, listStyle: 'none', padding: 0 }}>
                    {['01', '02', '03', '04'].map((n, i) => (
                      <li key={n} style={{ flex: 1 }}>
                        <a
                          href="#!"
                          onClick={(e) => {
                            e.preventDefault();
                            if (i < step) setStep(i);
                          }}
                          className="nav-link"
                          style={{
                            display: 'block',
                            textAlign: 'center',
                            padding: '12px 0',
                            borderRadius: 8,
                            fontWeight: 600,
                            background: i === step ? 'var(--primary)' : i < step ? 'var(--secondary)' : '#f0f0f0',
                            color: i <= step ? '#fff' : '#888'
                          }}
                        >
                          {n}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="tab-content">
                    {step === 0 && (
                      <div className="tab-pane" style={{ display: 'block' }}>
                        <h4 className="title">Where are you located?</h4>
                        <div className="row sp15">
                          <div className="col-md-6">
                            <label className="form-label">Country</label>
                            <div className="input-group">
                              <select className="form-select style-3" value={form.country} onChange={set('country')}>
                                {COUNTRIES.map((c) => (
                                  <option key={c}>{c}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Postcode</label>
                            <div className="input-group">
                              <input type="text" className="form-control" placeholder="324009" value={form.postcode} onChange={set('postcode')} />
                            </div>
                          </div>
                        </div>
                        <label className="form-label m-t15">What are you raising funds for?</label>
                        <div className="tag-donate style-1">
                          {CATEGORIES.map((cat) => (
                            <div className="donate-categories" key={cat}>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`cat-${cat}`}
                                  checked={form.categories.includes(cat)}
                                  onChange={() => toggleCategory(cat)}
                                />
                                <label className="form-check-label" htmlFor={`cat-${cat}`}>
                                  <span>{cat}</span>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="tab-pane" style={{ display: 'block' }}>
                        <h4 className="title">What's your name?</h4>
                        <div className="row sp15">
                          <div className="col-md-6">
                            <label className="form-label">First Name</label>
                            <div className="input-group">
                              <input required type="text" className="form-control" placeholder="First Name" value={form.firstName} onChange={set('firstName')} />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Last Name</label>
                            <div className="input-group">
                              <input type="text" className="form-control" placeholder="Last Name" value={form.lastName} onChange={set('lastName')} />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Phone Number</label>
                            <div className="input-group">
                              <input type="tel" className="form-control" placeholder="832141251" value={form.phone} onChange={set('phone')} />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Email address</label>
                            <div className="input-group">
                              <input required type="email" className="form-control" placeholder="marseloque@mail.com" value={form.email} onChange={set('email')} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="tab-pane" style={{ display: 'block' }}>
                        <h4 className="title">Your initial target</h4>
                        <div className="row sp15">
                          <div className="col-md-12">
                            <div className="form-group mb-0 row style-1 align-items-center">
                              <label className="form-label">Amount</label>
                              <div className="input-group">
                                <input type="number" min="0" className="form-control" placeholder="Amount" value={form.targetAmount} onChange={set('targetAmount')} />
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="m-t15">
                          Bear in mind that transaction fees, including credit and debit charges,
                          are deducted from each donation.
                        </p>
                        <div className="target-bx bg-grey" style={{ padding: 20, borderRadius: 8 }}>
                          <p>To receive money raised, please make sure:</p>
                          <ol>
                            <li>A passport or a driving licence</li>
                            <li>A bank account</li>
                            <li>A postal address</li>
                          </ol>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="tab-pane" style={{ display: 'block' }}>
                        <h4 className="title">Tell Me about Patient</h4>
                        <div className="row">
                          <div className="col-md-12">
                            <label className="form-label">Name</label>
                            <div className="input-group">
                              <input type="text" className="form-control" placeholder="Name" value={form.patient.name} onChange={setPatient('name')} />
                            </div>
                          </div>
                          <div className="col-md-12">
                            <label className="form-label">Phone Number</label>
                            <div className="input-group">
                              <input type="tel" className="form-control" placeholder="832141251" value={form.patient.phone} onChange={setPatient('phone')} />
                            </div>
                          </div>
                          <div className="col-md-12">
                            <label className="form-label">Medical Condition</label>
                            <div className="clearfix m-b20">
                              <select className="form-select style-3" value={form.patient.condition} onChange={setPatient('condition')}>
                                <option>Does Not Require Hospitalisation</option>
                                <option>Require Hospitalisation</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <label className="form-label">Age</label>
                            <div className="clearfix m-b20">
                              <select className="form-select style-3" value={form.patient.age} onChange={setPatient('age')}>
                                <option>Under 18 Years</option>
                                <option>18-30 Years</option>
                                <option>30-40 Years</option>
                                <option>40 Years</option>
                                <option>50 Years</option>
                                <option>60+ Years</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <label className="form-label">Enter Your City</label>
                            <div className="input-group">
                              <input type="text" className="form-control" placeholder="Kota, Rajasthan, India" value={form.patient.city} onChange={setPatient('city')} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="tab-pane text-center" style={{ display: 'block', padding: '40px 0' }}>
                        <i className="fa-solid fa-circle-check text-primary" style={{ fontSize: 64 }}></i>
                        <h4 className="title m-t20">Application Submitted!</h4>
                        <p>{result?.text}</p>
                      </div>
                    )}
                  </div>

                  {result && !result.ok && <div className="alert alert-danger py-2">{result.text}</div>}

                  {step < 4 && (
                    <div className="d-flex justify-content-between m-t30">
                      <button
                        type="button"
                        className="btn btn-light"
                        disabled={step === 0}
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                      >
                        Previous
                      </button>
                      {step < 3 ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={!canNext()}
                          onClick={() => setStep((s) => s + 1)}
                        >
                          Next
                        </button>
                      ) : (
                        <button type="button" className="btn btn-primary" disabled={busy} onClick={submit}>
                          {busy ? 'Submitting...' : 'Submit Application'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

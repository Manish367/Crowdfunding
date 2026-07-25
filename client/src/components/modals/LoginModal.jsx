import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  // bootstrap is loaded globally via the bundle import
  const bs = window.bootstrap || null;
  if (bs) {
    const modal = bs.Modal.getInstance(el) || new bs.Modal(el);
    modal.hide();
  }
}

export default function LoginModal() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login'); // login | signup | reset
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === 'login') await login(form.email, form.password);
      else if (mode === 'signup') await register(form.name, form.email, form.password);
      closeModal('modalLogin');
      setForm({ name: '', email: '', password: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal fade modal-wrapper auth-modal"
      id="modalLogin"
      tabIndex="-1"
      aria-labelledby="modalLogin"
      aria-hidden="true"
    >
      <div className="modal-dialog" role="document">
        {mode === 'reset' ? (
          <div className="modal-content" style={{ display: 'block' }}>
            <h2 className="title">Reset password?</h2>
            <form onSubmit={(e) => { e.preventDefault(); setMode('login'); }}>
              <div className="form-group password-icon-bx">
                <i className="fa fa-lock"></i>
                <p>
                  Enter your email address associated with your account, and we'll email you a link
                  to reset your password...
                </p>
              </div>
              <div className="form-group">
                <input type="email" className="form-control" placeholder="Enter email address" required />
              </div>
              <div className="form-group">
                <button type="submit" className="btn btn-sm btn-outline-primary btn-block">
                  Send reset link
                </button>
              </div>
              <a href="#!" className="sign-text" onClick={(e) => { e.preventDefault(); setMode('login'); }}>
                Back
              </a>
            </form>
          </div>
        ) : (
          <div className="modal-content" style={{ display: 'block' }}>
            <h2 className="title">{mode === 'login' ? 'Login Your Account' : 'Sign Up Your Account'}</h2>
            <form onSubmit={submit}>
              {error && <div className="alert alert-danger py-2">{error}</div>}
              {mode === 'signup' && (
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={set('name')}
                    required
                  />
                </div>
              )}
              <div className="form-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={set('email')}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={form.password}
                  onChange={set('password')}
                  required
                  minLength={6}
                />
                {mode === 'login' && (
                  <div className="reset-password">
                    <a
                      className="btn-link"
                      href="#!"
                      onClick={(e) => {
                        e.preventDefault();
                        setMode('reset');
                      }}
                    >
                      Reset password?
                    </a>
                  </div>
                )}
              </div>
              <div className="form-group">
                <button type="submit" disabled={busy} className="btn btn-sm btn-outline-primary btn-block">
                  {busy ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign Up'}
                </button>
              </div>
              <div className="sign-text">
                {mode === 'login' ? (
                  <span>
                    Don't have a Crowdfunding account?{' '}
                    <a
                      className="btn-link"
                      href="#!"
                      onClick={(e) => {
                        e.preventDefault();
                        setMode('signup');
                      }}
                    >
                      Sign up
                    </a>
                  </span>
                ) : (
                  <span>
                    Already have an account?{' '}
                    <a
                      className="btn-link"
                      href="#!"
                      onClick={(e) => {
                        e.preventDefault();
                        setMode('login');
                      }}
                    >
                      Login
                    </a>
                  </span>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

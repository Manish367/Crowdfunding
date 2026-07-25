import { useState } from 'react';
import api from '../api.js';

export default function SubscribeForm({ variant = 'action' }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/newsletter', { email });
      setMsg({ ok: true, text: res.data.message });
      setEmail('');
    } catch (err) {
      setMsg({ ok: false, text: err.response?.data?.message || 'Something went wrong' });
    }
  };

  return (
    <form className="dzSubscribe" onSubmit={submit}>
      <div className="dzSubscribeMsg text-white">
        {msg && <span className={msg.ok ? 'text-white' : 'text-danger'}>{msg.text}</span>}
      </div>
      <div className="input-group">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          type="email"
          className={`form-control ${variant === 'footer' ? 'transparent m-r20' : ''}`}
          placeholder="Enter your email address..."
        />
        {variant === 'footer' ? (
          <button type="submit" className="btn btn-primary">
            <span>SUBSCRIBE</span>
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        ) : (
          <div className="input-group-addon">
            <button type="submit" className="btn btn-secondary btn-rounded-lg">
              <span>SUBSCRIBE</span>
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        )}
      </div>
    </form>
  );
}

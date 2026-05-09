import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) {
      setError('Please complete all fields');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200 sm:p-12">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-600">AarogyaSmriti Mini</p>
          <h1 className="text-4xl font-semibold text-slate-900">Create your account</h1>
          <p className="text-slate-500">Start tracking medications, reminders, and wellness history.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</div>}
          <div className="space-y-4">
            <label className="block text-sm text-slate-300">
              Full Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 shadow-inner outline-none focus:border-brand-400"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 shadow-inner outline-none focus:border-brand-400"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Password
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 shadow-inner outline-none focus:border-brand-400"
                placeholder="Choose a password"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-brand-300 hover:text-brand-100">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

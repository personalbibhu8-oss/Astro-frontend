import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import StarField from '../components/StarField';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = mode === 'signup'
        ? form
        : { email: form.email, password: form.password };

      const res = mode === 'signup'
        ? await authApi.signup(payload)
        : await authApi.login(payload);

      login(res.data.token, form.name || form.email.split('@')[0]);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <StarField />

      <div className="w-full max-w-md">
        {/* Wordmark */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold">
              <path
                d="M10 1 L12 8 L19 10 L12 12 L10 19 L8 12 L1 10 L8 8 Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className="font-display text-4xl text-mist tracking-tight">Astra</h1>
          <p className="text-violet font-body text-sm mt-2 tracking-wide">
            Your sky, decoded daily
          </p>
        </div>

        {/* Card */}
        <div className="bg-void-card border border-violet-deep/50 rounded-2xl p-8 shadow-2xl shadow-black/40 backdrop-blur-sm">
          {/* Mode toggle */}
          <div className="flex mb-8 bg-void-light rounded-full p-1 relative">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 text-sm font-body font-medium rounded-full transition-all duration-300 relative z-10 ${
                mode === 'login' ? 'text-void' : 'text-mist-dim hover:text-mist'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-2.5 text-sm font-body font-medium rounded-full transition-all duration-300 relative z-10 ${
                mode === 'signup' ? 'text-void' : 'text-mist-dim hover:text-mist'
              }`}
            >
              Create account
            </button>
            <div
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gold rounded-full transition-transform duration-300 ease-out"
              style={{ transform: mode === 'signup' ? 'translateX(calc(100% + 8px))' : 'translateX(0)' }}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-body text-violet uppercase tracking-wide mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body placeholder:text-violet focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-body text-violet uppercase tracking-wide mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body placeholder:text-violet focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-body text-violet uppercase tracking-wide mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                minLength={6}
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body placeholder:text-violet focus:border-gold focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-sm text-red-400 font-body bg-red-950/30 border border-red-900/50 rounded-lg px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-light text-void font-body font-semibold py-3.5 rounded-lg transition-colors duration-200 disabled:opacity-50 mt-6"
            >
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-violet text-xs font-body mt-6">
          {mode === 'login' ? "New to Astra?" : 'Already have an account?'}{' '}
          <button
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-gold hover:text-gold-light transition-colors"
          >
            {mode === 'login' ? 'Create one' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}

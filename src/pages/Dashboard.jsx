import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { horoscopeApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import StarField from '../components/StarField';

const CATEGORIES = [
  { key: 'general', label: 'General' },
  { key: 'career', label: 'Career' },
  { key: 'love', label: 'Love' },
  { key: 'health', label: 'Health' },
];

const ZODIAC_GLYPHS = {
  Aries: '♈', Taurus: '♉', Gemini: '♊', Cancer: '♋',
  Leo: '♌', Virgo: '♍', Libra: '♎', Scorpio: '♏',
  Sagittarius: '♐', Capricorn: '♑', Aquarius: '♒', Pisces: '♓',
};

export default function Dashboard() {
  const [category, setCategory] = useState('general');
  const [reading, setReading] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { name, logout } = useAuth();
  const navigate = useNavigate();

  const fetchReading = async (cat) => {
    setLoading(true);
    setError('');
    try {
      const res = await horoscopeApi.getToday(cat);
      setReading(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not load your reading.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReading(category);
    horoscopeApi.getHistory()
  .then((res) => setHistory(Array.isArray(res.data) ? res.data : []))
  .catch(() => setHistory([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    fetchReading(cat);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const glyph = reading ? ZODIAC_GLYPHS[reading.zodiacSign] : '';

  return (
    <div className="min-h-screen relative pb-16">
      <StarField />

      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 20 20" className="text-gold">
            <path d="M10 1 L12 8 L19 10 L12 12 L10 19 L8 12 L1 10 L8 8 Z" fill="currentColor" />
          </svg>
          <span className="font-display text-lg text-mist">Astra</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs font-body text-violet hover:text-mist-dim transition-colors uppercase tracking-wide"
        >
          Sign out
        </button>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <p className="text-violet font-body text-sm tracking-wide">
            {name ? `Hello, ${name}` : 'Hello'}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-mist mt-1">
            Today's reading
          </h1>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => handleCategoryChange(c.key)}
              className={`px-4 py-2 rounded-full text-sm font-body transition-colors ${
                category === c.key
                  ? 'bg-gold text-void font-medium'
                  : 'bg-void-card text-mist-dim border border-violet-deep hover:border-violet'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Reading card */}
        <div className="bg-void-card border border-violet-deep/50 rounded-2xl p-8 shadow-2xl shadow-black/40 mb-10 min-h-[240px]">
          {loading && (
            <div className="flex items-center justify-center h-40">
              <p className="text-violet font-body text-sm animate-pulse">
                Reading the sky…
              </p>
            </div>
          )}

          {!loading && error && (
            <p className="text-sm text-red-400 font-body bg-red-950/30 border border-red-900/50 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          {!loading && !error && reading && (
            <>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-violet-deep/40">
                <div className="w-14 h-14 rounded-full bg-void-light border border-gold-dim flex items-center justify-center text-2xl text-gold">
                  {glyph}
                </div>
                <div>
                  <p className="font-display text-xl text-mist">{reading.zodiacSign}</p>
                  <p className="text-violet text-xs font-body uppercase tracking-wide">
                    Life-path {reading.numerologyNumber} · {reading.readingDate}
                  </p>
                </div>
              </div>
              <p className="text-mist font-body leading-relaxed">
                {reading.prediction}
              </p>
            </>
          )}
        </div>

        {/* History */}
        {history.length > 0 && (
          <div>
            <h2 className="font-display text-xl text-mist mb-4">Past readings</h2>
            <div className="space-y-3">
              {history.slice(0, 5).map((h) => (
                <div
                  key={h.id}
                  className="bg-void-card/60 border border-violet-deep/30 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-body text-gold uppercase tracking-wide">
                      {h.category}
                    </span>
                    <span className="text-xs font-body text-violet">
                      {h.readingDate}
                    </span>
                  </div>
                  <p className="text-mist-dim font-body text-sm leading-relaxed line-clamp-2">
                    {h.aiPrediction}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { horoscopeApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import StarField from '../components/StarField';
import MoonProgress from '../components/MoonProgress';

const STEPS = ['dob', 'time', 'place'];

export default function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ dob: '', birthTime: '', birthPlace: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { name } = useAuth();
  const navigate = useNavigate();

  const next = () => {
    setError('');
    if (step === 0 && !data.dob) return setError('Please enter your date of birth.');
    if (step === 1 && !data.birthTime) return setError('Please enter your birth time.');
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      submit();
    }
  };

  const back = () => {
    setError('');
    if (step > 0) setStep(step - 1);
  };

  const submit = async () => {
    if (!data.birthPlace) return setError('Please enter your birth place.');
    setLoading(true);
    setError('');
    try {
      await horoscopeApi.saveBirthDetails(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      next();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <StarField />

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <p className="text-violet font-body text-sm tracking-wide">
            {name ? `Welcome, ${name}` : 'Welcome'}
          </p>
          <h1 className="font-display text-3xl text-mist mt-1">Chart your sky</h1>
        </div>

        <MoonProgress currentStep={step} />

        <div className="bg-void-card border border-violet-deep/50 rounded-2xl p-8 shadow-2xl shadow-black/40 min-h-[280px] flex flex-col">
          <div className="flex-1">
            {step === 0 && (
              <div key="dob" className="animate-[fadeIn_0.4s_ease]">
                <h2 className="font-display text-xl text-mist mb-2">When were you born?</h2>
                <p className="text-violet text-sm font-body mb-6">
                  This sets your zodiac sign and life-path number.
                </p>
                <input
                  type="date"
                  autoFocus
                  value={data.dob}
                  onChange={(e) => setData({ ...data, dob: e.target.value })}
                  onKeyDown={handleKeyDown}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body focus:border-gold focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>
            )}

            {step === 1 && (
              <div key="time" className="animate-[fadeIn_0.4s_ease]">
                <h2 className="font-display text-xl text-mist mb-2">What time?</h2>
                <p className="text-violet text-sm font-body mb-6">
                  As close as you know it — check your birth certificate if unsure.
                </p>
                <input
                  type="time"
                  autoFocus
                  value={data.birthTime}
                  onChange={(e) => setData({ ...data, birthTime: e.target.value })}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body focus:border-gold focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>
            )}

            {step === 2 && (
              <div key="place" className="animate-[fadeIn_0.4s_ease]">
                <h2 className="font-display text-xl text-mist mb-2">Where were you born?</h2>
                <p className="text-violet text-sm font-body mb-6">
                  City and country is enough.
                </p>
                <input
                  type="text"
                  autoFocus
                  value={data.birthPlace}
                  onChange={(e) => setData({ ...data, birthPlace: e.target.value })}
                  onKeyDown={handleKeyDown}
                  placeholder="e.g. Bengaluru, India"
                  className="w-full bg-void-light border border-violet-deep rounded-lg px-4 py-3 text-mist font-body placeholder:text-violet focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            )}

            {error && (
              <p className="text-sm text-red-400 font-body bg-red-950/30 border border-red-900/50 rounded-lg px-4 py-2.5 mt-4">
                {error}
              </p>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <button
                onClick={back}
                className="px-5 py-3 rounded-lg border border-violet-deep text-mist-dim font-body text-sm hover:border-violet transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={next}
              disabled={loading}
              className="flex-1 bg-gold hover:bg-gold-light text-void font-body font-semibold py-3 rounded-lg transition-colors duration-200 disabled:opacity-50"
            >
              {loading ? 'Saving…' : step === STEPS.length - 1 ? 'Reveal my chart' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

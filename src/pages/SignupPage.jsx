import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import BrandMark from '../components/BrandMark.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function SignupPage() {
  const { signup } = usePrajna();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Undergraduate Computer Science');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = signup({ name, email, password, role });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0B1426] grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <section className="relative flex flex-col justify-between bg-[#0B1426] px-6 py-8 sm:px-10 lg:col-span-6 lg:px-14 lg:py-10">
        <div>
          <BrandMark light />
          <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Build your personal adaptive study space.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            All study documents, quiz scores, concept diagnoses, and learning progress are persisted directly in your browser using LocalStorage.
          </p>
        </div>

        <div className="my-6 h-[280px] w-full rounded-2xl border border-white/10 sm:h-[360px]">
          <ThreeCanvas
            variant="pathway"
            className="h-full w-full rounded-2xl"
            ariaLabel="Ascending 3D learning pathway representing progress from confusion to mastery"
          />
        </div>

        <p className="text-xs text-slate-400">
          Frontend academic prototype · Zero API keys required
        </p>
      </section>

      <section className="flex flex-col justify-center bg-[#F4F7FB] px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(11,20,38,0.22)]">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1426]">
            Create student account
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Start analyzing PDFs and mastering topics step by step.
          </p>

          {error && (
            <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signup-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Priya Sharma"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                id="signup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </div>

            <div>
              <label htmlFor="signup-role" className="mb-1.5 block text-sm font-medium text-slate-700">
                Academic track
              </label>
              <input
                id="signup-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Create account & enter dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/" className="font-semibold text-[#1D4ED8] hover:underline">
              Back to login
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

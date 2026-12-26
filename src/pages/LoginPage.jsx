import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import BrandMark from '../components/BrandMark.jsx';
import ThreeCanvas from '../components/ThreeCanvas.jsx';
import { usePrajna } from '../context/PrajnaContext.jsx';

export default function LoginPage() {
  const { login, auth } = usePrajna();
  const navigate = useNavigate();

  const [email, setEmail] = useState('student@prajna.ai');
  const [password, setPassword] = useState('prajna123');
  const [rememberMe, setRememberMe] = useState(auth.rememberMe ?? true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password, rememberMe);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate('/dashboard', { replace: true });
  };

  const fillDemo = () => {
    setEmail('student@prajna.ai');
    setPassword('prajna123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#0B1426] grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Left 3D Cinematic Showcase */}
      <section className="relative flex flex-col justify-between bg-[#0B1426] px-6 py-8 sm:px-10 lg:col-span-7 lg:px-14 lg:py-10 overflow-hidden">
        <div className="relative z-10">
          <BrandMark light />
          <div className="mt-8 max-w-xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              Understand Better. Learn Smarter.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300 max-w-lg">
              Upload study PDFs, explore interactive 3D concept explanations, diagnose misunderstandings automatically, and build lasting mastery through adaptive re-teaching.
            </p>
          </div>
        </div>

        {/* Dedicated 3D Floating Open Book Stage */}
        <div className="relative my-6 h-[290px] w-full rounded-2xl border border-white/10 bg-[#0B1426] sm:h-[360px] lg:my-4 lg:h-[420px]">
          <ThreeCanvas
            variant="book"
            className="h-full w-full rounded-2xl"
            ariaLabel="Interactive 3D floating open book surrounded by glowing knowledge elements"
          />
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
          <span>PDF Document Analysis</span>
          <span aria-hidden="true">·</span>
          <span>3D Concept Visuals</span>
          <span aria-hidden="true">·</span>
          <span>Misunderstanding Detection</span>
          <span aria-hidden="true">·</span>
          <span>Adaptive Re-teaching</span>
        </div>
      </section>

      {/* Right Clean Login Surface */}
      <section className="flex flex-col justify-center bg-[#F4F7FB] px-6 py-12 sm:px-10 lg:col-span-5 lg:px-14">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(11,20,38,0.22)]">
          <div className="mb-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1426]">
              Sign in to your workspace
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Continue your adaptive learning journey with Python Loops and uploaded PDFs.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0B1426] transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                placeholder="student@prajna.ai"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm text-[#0B1426] transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  placeholder="Enter your password"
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

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={fillDemo}
                className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer whitespace-nowrap"
              >
                Use demo login
              </button>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40 cursor-pointer"
            >
              <span>Log in to Prajna AI</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Clean Demo Credentials Reference */}
          <div className="mt-6 rounded-xl bg-[#F4F7FB] border border-slate-200/80 px-4 py-3 text-xs text-slate-600">
            <p className="font-semibold text-[#0B1426]">Demo student credentials</p>
            <p className="mt-1 font-mono text-[12px] text-slate-700">
              student@prajna.ai / prajna123
            </p>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to Prajna AI?{' '}
            <Link to="/signup" className="font-semibold text-[#1D4ED8] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

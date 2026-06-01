import React, { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    // TODO: wire up actual auth
    console.log('login', { email, password });
    alert('Logged in (demo)');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-6">
      <div className="w-full max-w-230 rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(2,6,23,0.7)] flex flex-col md:flex-row backdrop-blur-sm">
        <div className="flex-1 p-8 md:p-12 bg-linear-to-b from-white/5 to-white/1">
          <div className="max-w-95">
            <h1 className="m-0 text-2xl font-semibold">Welcome back</h1>
            <p className="text-slate-300 mt-2">Sign in to continue to your dashboard</p>

            <form onSubmit={onSubmit} className="mt-6">
              <label className="block text-[13px] text-slate-300 mb-2">Email</label>
              <input
                className="w-full px-4 py-3 mb-3 rounded-2xl border border-white/10 bg-transparent text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
              />

              <label className="block text-[13px] text-slate-300 mb-2">Password</label>
              <input
                className="w-full px-4 py-3 mb-3 rounded-2xl border border-white/10 bg-transparent text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3 text-[13px] text-slate-300">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-slate-900 text-cyan-500" />
                  Remember
                </label>
                <a className="text-cyan-300 hover:text-cyan-200" href="#">Forgot?</a>
              </div>

              {error && <div className="text-rose-300 mb-3 text-sm">{error}</div>}

              <button
                className="w-full px-4 py-3 rounded-[10px] bg-linear-to-r from-cyan-500 to-blue-500 text-slate-900 font-bold cursor-pointer"
                type="submit"
              >
                Sign in
              </button>
            </form>

            <div className="mt-5 flex items-center gap-3">
              <div className="h-px bg-white/5 flex-1" />
              <div className="text-[12px] text-slate-400">or continue with</div>
              <div className="h-px bg-white/5 flex-1" />
            </div>

            <div className="mt-3 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="flex-1 px-4 py-3 rounded-[10px] border border-white/10 bg-transparent text-slate-100 hover:bg-white/5 transition"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Sign in with Google (demo)');
                }}
              >
                Google
              </button>
              <button
                type="button"
                className="flex-1 px-4 py-3 rounded-[10px] border border-white/10 bg-transparent text-slate-100 hover:bg-white/5 transition"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Sign in with GitHub (demo)');
                }}
              >
                GitHub
              </button>
            </div>

            <p className="text-[13px] text-slate-300 mt-4">
              Don't have an account?{' '}
              <a className="text-cyan-300 hover:text-cyan-200" href="#">Create one</a>
            </p>
          </div>
        </div>

        <div className="flex-1 p-8 md:p-12 bg-linear-to-b from-white/1 to-white/2 flex items-center justify-center">
          <div className="text-center">
            <div className="w-36 h-36 rounded-[20px] mx-auto bg-linear-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-slate-900 font-extrabold text-4xl">CS</div>
            <h3 className="mt-5 text-xl font-semibold">Commerce Store</h3>
            <p className="text-slate-300 max-w-[320px] mx-auto mt-2">
              Manage products, orders and customers from a beautiful, modern admin panel. Fast, secure and easy to use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

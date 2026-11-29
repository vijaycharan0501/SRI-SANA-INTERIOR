import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { api } from '@services/api';

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('admin@srisanainterior.com');
  const [password, setPassword] = useState('SriSana@Luxury2026!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.login(email, password);
      if (res.token) {
        localStorage.setItem('sri_sana_admin_token', res.token);
        localStorage.setItem('sri_sana_admin_user', JSON.stringify(res.user));
        if (onLoginSuccess) onLoginSuccess(res.user);
      }
    } catch (err) {
      setError(err.message || 'Login failed. Verify your administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-[#1A1A1A]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#242424] border border-[#C5A46D]/30 p-8 sm:p-10 shadow-2xl"
      >
        <div className="text-center mb-8">
          <p className="eyebrow text-[#C5A46D] mb-1">Administrative Gateway</p>
          <span className="gold-line mx-auto mb-4" />
          <h2 className="font-serif text-2xl font-bold text-white tracking-wide">
            SRI SANA MODULAR INTERIOR
          </h2>
          <p className="text-white/60 text-xs mt-2">
            Secure Studio Command & Management Portal
          </p>
        </div>

        {error && (
          <div className="bg-red-950/50 border border-red-500/50 text-red-200 text-xs p-3.5 mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[0.7rem] uppercase tracking-wider text-white/80 font-medium mb-1.5">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-white/20 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C5A46D] transition-colors"
              placeholder="admin@srisanainterior.com"
            />
          </div>

          <div>
            <label className="block text-[0.7rem] uppercase tracking-wider text-white/80 font-medium mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-white/20 text-white text-sm px-4 py-3 focus:outline-none focus:border-[#C5A46D] transition-colors"
              placeholder="••••••••••••"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary justify-center text-xs py-3.5"
            >
              {loading ? 'Authenticating Secure Session…' : 'Access Admin Dashboard'}
            </button>
          </div>

          <div className="text-center pt-2">
            <span className="text-[0.68rem] text-white/40 block">
              Default Seed Key: <code className="text-[#C5A46D]">admin@srisanainterior.com</code>
            </span>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

export default function AuthPage({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? { username, email, password } : { email, password };
      const res = await api.post(endpoint, payload);
      localStorage.setItem('24films_token', res.data.token);
      onAuthSuccess(res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-[#1F252B] p-8 rounded-xl border border-white/10 shadow-2xl space-y-5">
        <h1 className="text-xl font-extrabold text-white">
          {isRegister ? 'Create your 24Films account' : 'Sign in to 24Films'}
        </h1>

        {error && (
          <div className="p-3 rounded bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs uppercase text-[#9AB] mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#2C3440] text-white rounded px-3 py-2 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs uppercase text-[#9AB] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#2C3440] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase text-[#9AB] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#2C3440] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded bg-[#00E054] text-[#14181C] font-extrabold text-xs uppercase tracking-wider hover:bg-[#00c94b]"
          >
            {isRegister ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="text-xs text-[#40BCF4] hover:underline"
        >
          {isRegister ? 'Already have an account? Sign in' : 'New here? Create an account'}
        </button>
      </div>
    </div>
  );
}

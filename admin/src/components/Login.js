import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = ({ setToken, backendUrl }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const response = await axios.post(`${backendUrl}/api/user/admin`, {
        email,
        password,
      });

      if (response.data?.success && response.data.token) {
        setToken(response.data.token);
        toast.success('Signed in to FOREVER. Admin.');
      } else {
        toast.error(response.data?.message || 'Invalid credentials.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F9] text-[#3A383A] flex items-center justify-center p-5 sm:p-8">
      <main className="w-full max-w-md bg-[#FFFFFF] border border-[#E5E1E6] rounded-md p-8 sm:p-10 flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="inline-flex items-baseline gap-0.5">
            <span className="font-title text-[22px] font-semibold tracking-[0.2em] text-[#3A383A] uppercase">
              FOREVER
            </span>
            <span className="w-2 h-2 rounded-full bg-[#C288A4] inline-block" aria-hidden="true" />
          </div>
          <span className="font-label text-[11px] font-semibold uppercase text-[#6E6A6F] tracking-widest">
            Admin Panel
          </span>
        </div>

        <h1 className="font-headline text-[26px] sm:text-[28px] font-medium text-[#3A383A] text-center">
          Administrator Sign In
        </h1>

        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-[#3A383A]">
              Email Address
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@forever.com"
              required
              className="px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-[#3A383A]">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              required
              className="px-3.5 py-2.5 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] disabled:opacity-60 text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] mt-2 transition-colors"
          >
            {submitting ? 'Signing In...' : 'Login'}
          </button>
        </form>

        <div className="p-3.5 rounded-sm bg-[#FAF8F9] border border-[#E5E1E6] text-[12px] text-[#6E6A6F] flex items-center justify-between gap-2">
          <div>
            <p className="font-semibold text-[#3A383A]">Default Admin Credentials</p>
            <p className="font-mono text-[11px]">admin@forever.com / admin123</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEmail('admin@forever.com');
              setPassword('admin123');
            }}
            className="px-3 py-1.5 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] hover:border-[#C288A4] text-[#3A383A] font-semibold uppercase text-[11px] shrink-0"
          >
            Fill
          </button>
        </div>
      </main>
    </div>
  );
};

export default Login;

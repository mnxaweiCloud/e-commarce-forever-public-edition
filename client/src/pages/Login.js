import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { token, setToken, setUser, navigate, backendUrl } = useContext(ShopContext);

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      if (currentState === 'Sign Up') {
        const res = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        });
        if (res.data?.success) {
          setToken(res.data.token);
          setUser(res.data.user);
          toast.success('Welcome to FOREVER.');
          navigate('/');
        } else {
          toast.error(res.data?.message || 'Registration failed.');
        }
      } else {
        const res = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
        if (res.data?.success) {
          setToken(res.data.token);
          setUser(res.data.user);
          toast.success('Signed in successfully.');
          navigate('/');
        } else {
          toast.error(res.data?.message || 'Login failed.');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'px-4 py-3 rounded-sm bg-[#F3F2F4] border border-[#E5E1E6] text-[14px] text-[#3A383A] placeholder:text-[#6E6A6F] focus:bg-[#FFFFFF] focus:border-[#C288A4] focus:outline-none';

  return (
    <section className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-16 flex items-center justify-center">
      <form onSubmit={onSubmitHandler} className="w-full max-w-md flex flex-col gap-4">
        <div className="flex items-center justify-center gap-3 mb-2">
          <h1 className="font-headline text-[32px] sm:text-[36px] font-medium text-[#3A383A]">
            {currentState}
          </h1>
          <span className="w-8 h-0.5 bg-[#C288A4] inline-block" aria-hidden="true" />
        </div>

        {currentState === 'Sign Up' && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            required
            className={inputClass}
          />
        )}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          required
          className={inputClass}
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className={inputClass}
        />

        <div className="flex items-center justify-between text-[13px] pt-1">
          <button
            type="button"
            onClick={() =>
              toast.info('Contact concierge@foreveratelier.com for password assistance.')
            }
            className="text-[#6E6A6F] hover:text-[#3A383A]"
          >
            Forgot your password?
          </button>

          {currentState === 'Login' ? (
            <button
              type="button"
              onClick={() => setCurrentState('Sign Up')}
              className="text-[#3A383A] hover:text-[#A66A87] font-semibold"
            >
              Create account
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentState('Login')}
              className="text-[#3A383A] hover:text-[#A66A87] font-semibold"
            >
              Login here
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-sm bg-[#C288A4] hover:bg-[#A66A87] disabled:opacity-60 text-[#FFFFFF] font-label text-[13px] font-semibold uppercase tracking-[0.75px] mt-2 transition-colors"
        >
          {submitting
            ? 'Please wait...'
            : currentState === 'Login'
            ? 'Sign In'
            : 'Sign Up'}
        </button>

        {currentState === 'Login' && (
          <div className="mt-4 p-4 rounded-sm bg-[#FAF8F9] border border-[#E5E1E6] text-[12px] text-[#6E6A6F] flex items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-[#3A383A]">Demo Client Account</p>
              <p className="font-mono text-[11px]">claire@foreveratelier.com / password123</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('claire@foreveratelier.com');
                setPassword('password123');
              }}
              className="px-3 py-1.5 rounded-sm border border-[#E5E1E6] bg-[#FFFFFF] hover:border-[#C288A4] text-[#3A383A] font-semibold uppercase text-[11px] shrink-0"
            >
              Fill
            </button>
          </div>
        )}
      </form>
    </section>
  );
};

export default Login;

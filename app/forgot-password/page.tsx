"use client";
import { useState } from 'react';
import Link from 'next/link';
import axiosInstance from '@/lib/axios';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!/^[^\s@]+@[^\s@]+\.(xyz|com)$/.test(email)) {
      setError('Email must be a valid .xyz or .com domain email');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post('/agent/forgot-password', { email });
      setMessage(response.data.message);
    } catch (err: any) {
      setError(
        err.response?.status === 429
          ? 'Too many requests. Please try again later.'
          : 'Could not send the reset email. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:m-10">
      <form
        onSubmit={handleSubmit}
        className="relative border border-gray-100 space-y-3 max-w-md mx-auto rounded-md bg-white p-6 shadow-xl lg:p-10"
      >
        <h1 className="mb-6 text-xl font-semibold lg:text-2xl">Forgot Password</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
        )}
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">{message}</div>
        )}

        <div>
          <label htmlFor="email" className="block mb-1">Email Address <span className="text-red-500">*</span></label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@domain.xyz"
            className="mt-2 h-12 w-full rounded-md bg-gray-100 px-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-md bg-blue-600 p-2 text-center font-semibold text-white hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>

        <div className="text-center pt-4">
          <Link href="/signin" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Back to sign in
          </Link>
        </div>
      </form>
    </div>
  );
}

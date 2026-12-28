"use client";
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import axiosInstance from '@/lib/axios';

function ResetPasswordForm() {
  const token = useSearchParams().get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) {
      setError('Password must be at least 8 letters and numbers, with at least one of each');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await axiosInstance.post('/agent/reset-password', { token, newPassword: password });
      setDone(true);
    } catch (err: any) {
      const message = err.response?.data?.message;
      setError(
        (Array.isArray(message) ? message[0] : message) ||
          'Could not reset the password. Please try again.',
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
        <h1 className="mb-6 text-xl font-semibold lg:text-2xl">Reset Password</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
        )}

        {done ? (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
            Your password has been reset. You can now sign in.
          </div>
        ) : !token ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            This reset link is incomplete. Please request a new one.
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="password" className="block mb-1">New Password <span className="text-red-500">*</span></label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 h-12 w-full rounded-md bg-gray-100 px-3"
              />
            </div>
            <div>
              <label htmlFor="confirm" className="block mb-1">Confirm Password <span className="text-red-500">*</span></label>
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="mt-2 h-12 w-full rounded-md bg-gray-100 px-3"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-md bg-blue-600 p-2 text-center font-semibold text-white hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Reset Password'}
            </button>
          </>
        )}

        <div className="text-center pt-4">
          <Link
            href={!done && !token ? '/forgot-password' : '/signin'}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {!done && !token ? 'Request a new link' : 'Back to sign in'}
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}

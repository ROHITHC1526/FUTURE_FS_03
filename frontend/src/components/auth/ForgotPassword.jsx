import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import authService from '../../services/authService';
import Button from '../ui/Button';
import { HiMail, HiArrowLeft } from 'react-icons/hi';

export default function ForgotPassword({ onBack }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.forgotPassword(data.email);
      setSent(true);
      toast.success('Reset link sent to your email! 📧', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to send reset email.';
      toast.error(msg, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">📧</div>
        <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-2">
          Check Your Email
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          We've sent a password reset link to your email address. Please check your inbox.
        </p>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-titan-silver font-heading text-sm uppercase tracking-wider hover:text-white transition-colors"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <p className="text-gray-400 text-sm text-center mb-4">
        Enter your email address and we'll send you a link to reset your password.
      </p>

      <div>
        <div className="relative">
          <HiMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
            })}
            type="email"
            placeholder="Email Address"
            className="input-field pl-10"
          />
        </div>
        {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
      </div>

      <Button type="submit" loading={loading} className="w-full" size="lg">
        Send Reset Link
      </Button>

      <div className="text-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-titan-silver font-heading text-sm uppercase tracking-wider hover:text-white transition-colors"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to Login
        </button>
      </div>
    </form>
  );
}

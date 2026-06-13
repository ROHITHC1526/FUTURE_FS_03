import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import authService from '../services/authService';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/layout/PageTransition';
import { HiLockClosed, HiEye, HiEyeOff, HiCheck } from 'react-icons/hi';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.resetPassword(token, data.password);
      setSuccess(true);
      toast.success('Password reset successful! 🎉', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Reset failed. Link may have expired.';
      toast.error(msg, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <PageTransition>
        <section className="min-h-screen flex items-center justify-center bg-black">
          <Card className="p-10 text-center max-w-md w-full mx-4" hover={false}>
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <HiCheck className="h-8 w-8 text-success" />
            </div>
            <h2 className="font-display text-3xl tracking-wider mb-3">PASSWORD RESET</h2>
            <p className="text-gray-400 text-sm mb-6">
              Your password has been reset successfully. Redirecting you to login...
            </p>
            <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-titan-silver animate-pulse" style={{ width: '100%' }} />
            </div>
          </Card>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="min-h-screen flex items-center justify-center bg-black noise-overlay">
        <Card className="p-10 max-w-md w-full mx-4" hover={false}>
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl tracking-wider mb-2">NEW PASSWORD</h2>
            <p className="text-gray-400 text-sm">Enter your new password below.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <div className="relative">
                <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Minimum 6 characters' },
                  })}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="New Password"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <div className="relative">
                <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) => value === password || 'Passwords do not match',
                  })}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm New Password"
                  className="input-field pl-10"
                />
              </div>
              {errors.confirmPassword && <p className="text-danger text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <Button type="submit" loading={loading} className="w-full" size="lg">
              Reset Password
            </Button>
          </form>
        </Card>
      </section>
    </PageTransition>
  );
}

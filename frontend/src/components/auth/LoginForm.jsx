import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { loginStart, loginSuccess, loginFailure } from '../../store/authSlice';
import authService from '../../services/authService';
import Button from '../ui/Button';
import { HiMail, HiLockClosed, HiEye, HiEyeOff } from 'react-icons/hi';

export default function LoginForm({ onSwitch, onForgot, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    dispatch(loginStart());
    try {
      const res = await authService.login(data);
      localStorage.setItem('titan_token', res.data.token);
      localStorage.setItem('titan_user', JSON.stringify(res.data.user));
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
      toast.success(`Welcome back, ${res.data.user.name}! 💪`, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      dispatch(loginFailure(msg));
      toast.error(msg, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Email */}
      <div>
        <div className="relative">
          <HiMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
            })}
            type="email"
            placeholder="Email Address"
            className="input-field pl-10"
            autoComplete="email"
          />
        </div>
        {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <div className="relative">
          <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Minimum 6 characters' },
            })}
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            className="input-field pl-10 pr-10"
            autoComplete="current-password"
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

      {/* Forgot Password */}
      <div className="text-right">
        <button
          type="button"
          onClick={onForgot}
          className="text-titan-silver text-xs font-heading uppercase tracking-wider hover:text-white transition-colors"
        >
          Forgot Password?
        </button>
      </div>

      {/* Submit */}
      <Button type="submit" loading={loading} className="w-full" size="lg">
        Sign In
      </Button>

      {/* Divider */}
      <div className="relative my-6">
        <div className="section-divider" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-800 px-4 text-gray-400 text-xs font-heading uppercase tracking-wider">
          or
        </span>
      </div>

      {/* Switch to Register */}
      <p className="text-center text-gray-400 text-sm">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="text-titan-silver font-semibold hover:text-white transition-colors"
        >
          Sign Up Free
        </button>
      </p>
    </form>
  );
}

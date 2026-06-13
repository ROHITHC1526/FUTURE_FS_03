import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { loginSuccess } from '../../store/authSlice';
import authService from '../../services/authService';
import Button from '../ui/Button';
import { HiUser, HiMail, HiLockClosed, HiPhone, HiEye, HiEyeOff } from 'react-icons/hi';

export default function RegisterForm({ onSwitch, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await authService.register({
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        referralCode: data.referralCode || undefined,
      });
      localStorage.setItem('titan_token', res.data.token);
      localStorage.setItem('titan_user', JSON.stringify(res.data.user));
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
      toast.success(`Welcome to TITAN FITNESS, ${res.data.user.name}! 🎉`, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(msg, {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Name */}
      <div>
        <div className="relative">
          <HiUser className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
            placeholder="Full Name"
            className="input-field pl-10"
            autoComplete="name"
          />
        </div>
        {errors.name && <p className="text-danger text-xs mt-1">{errors.name.message}</p>}
      </div>

      {/* Email */}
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
            autoComplete="email"
          />
        </div>
        {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <div className="relative">
          <HiPhone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('phone')}
            placeholder="Phone Number (optional)"
            className="input-field pl-10"
            autoComplete="tel"
          />
        </div>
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
            autoComplete="new-password"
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

      {/* Confirm Password */}
      <div>
        <div className="relative">
          <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            {...register('confirmPassword', {
              required: 'Please confirm password',
              validate: (value) => value === password || 'Passwords do not match',
            })}
            type={showPassword ? 'text' : 'password'}
            placeholder="Confirm Password"
            className="input-field pl-10"
            autoComplete="new-password"
          />
        </div>
        {errors.confirmPassword && <p className="text-danger text-xs mt-1">{errors.confirmPassword.message}</p>}
      </div>

      {/* Referral Code */}
      <div>
        <input
          {...register('referralCode')}
          placeholder="Referral Code (optional)"
          className="input-field"
        />
      </div>

      {/* Submit */}
      <Button type="submit" loading={loading} className="w-full" size="lg">
        Create Account
      </Button>

      {/* Switch */}
      <p className="text-center text-gray-400 text-sm">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch} className="text-titan-silver font-semibold hover:text-white transition-colors">
          Sign In
        </button>
      </p>
    </form>
  );
}

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeAuthModal } from '../../store/uiSlice';
import { loginSuccess, loginFailure, loginStart } from '../../store/authSlice';
import Modal from '../ui/Modal';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForgotPassword from './ForgotPassword';

/**
 * TITAN FITNESS — Auth Modal (Login / Register / Forgot Password)
 */
export default function AuthModal() {
  const [view, setView] = useState('login'); // login | register | forgot
  const dispatch = useDispatch();
  const { isAuthModalOpen } = useSelector((s) => s.ui);

  const handleClose = () => {
    dispatch(closeAuthModal());
    setTimeout(() => setView('login'), 300);
  };

  const titles = {
    login: 'Welcome Back',
    register: 'Join TITAN FITNESS',
    forgot: 'Reset Password',
  };

  return (
    <Modal isOpen={isAuthModalOpen} onClose={handleClose} title={titles[view]} size="sm">
      {view === 'login' && (
        <LoginForm
          onSwitch={() => setView('register')}
          onForgot={() => setView('forgot')}
          onClose={handleClose}
        />
      )}
      {view === 'register' && (
        <RegisterForm
          onSwitch={() => setView('login')}
          onClose={handleClose}
        />
      )}
      {view === 'forgot' && (
        <ForgotPassword
          onBack={() => setView('login')}
        />
      )}
    </Modal>
  );
}

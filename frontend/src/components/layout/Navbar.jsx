import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMobileMenu, closeMobileMenu, openAuthModal, openBookingModal } from '../../store/uiSlice';
import { logout } from '../../store/authSlice';
import { HiMenuAlt3, HiX, HiUser, HiLogout, HiCalendar, HiViewGrid } from 'react-icons/hi';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Programs', path: '/workouts' },
  { label: 'Trainers', path: '/trainers' },
  { label: 'Membership', path: '/membership' },
  { label: 'Transformations', path: '/success-stories' },
  { label: 'Blog', path: '/blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isMobileMenuOpen } = useSelector((s) => s.ui);
  const { isAuthenticated, user } = useSelector((s) => s.auth);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    dispatch(closeMobileMenu());
    setUserMenuOpen(false);
  }, [location.pathname, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('titan_token');
    localStorage.removeItem('titan_user');
    setUserMenuOpen(false);
    toast.success('Logged out successfully!', {
      style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
    });
    navigate('/');
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-black/80 backdrop-blur-xl border-b border-gray-600/30'
            : 'py-5 bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-titan flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="transition-transform duration-300 group-hover:scale-110">
                <rect x="2" y="14" width="36" height="4" rx="1" fill="#C0C0C0" />
                <rect x="6" y="8" width="6" height="16" rx="2" fill="#C0C0C0" />
                <rect x="28" y="8" width="6" height="16" rx="2" fill="#C0C0C0" />
                <rect x="2" y="10" width="4" height="12" rx="1" fill="#E8E8E8" />
                <rect x="34" y="10" width="4" height="12" rx="1" fill="#E8E8E8" />
                <rect x="16" y="22" width="8" height="6" rx="1" fill="#C0C0C0" opacity="0.6" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.2em] text-white">
                TITAN
              </span>
              <span className="font-heading text-[0.6rem] tracking-[0.35em] text-titan-silver -mt-1">
                FITNESS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative font-heading text-sm uppercase tracking-wider text-gray-200 hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-titan-silver transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA / User Menu */}
          <div className="hidden lg:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Book Session Button */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => dispatch(openBookingModal())}
                >
                  Book Session
                </Button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-titan-silver/30 to-gray-700 flex items-center justify-center border border-gray-500">
                      <span className="font-display text-xs text-titan-silver">
                        {user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase() || 'U'}
                      </span>
                    </div>
                    <span className="font-heading text-sm text-gray-200 hidden xl:inline">
                      {user?.name?.split(' ')[0] || 'User'}
                    </span>
                  </button>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        className="absolute right-0 top-full mt-2 w-56 glass-card p-2"
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                      >
                        <div className="px-3 py-2 mb-2 border-b border-gray-600/30">
                          <p className="font-heading text-sm font-bold text-white">{user?.name}</p>
                          <p className="text-gray-400 text-xs">{user?.email}</p>
                        </div>
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors text-sm"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <HiViewGrid className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors text-sm"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <HiUser className="h-4 w-4" /> Profile
                        </Link>
                        <button
                          onClick={() => { setUserMenuOpen(false); dispatch(openBookingModal()); }}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors text-sm"
                        >
                          <HiCalendar className="h-4 w-4" /> Book Session
                        </button>
                        <div className="border-t border-gray-600/30 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-sm"
                          >
                            <HiLogout className="h-4 w-4" /> Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => dispatch(openAuthModal())}
                  className="font-heading text-sm uppercase tracking-wider text-gray-200 hover:text-white transition-colors"
                >
                  Login
                </button>
                <Button size="sm" onClick={() => dispatch(openAuthModal())}>
                  Join Now
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-white hover:text-titan-silver transition-colors"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <HiX className="h-7 w-7" /> : <HiMenuAlt3 className="h-7 w-7" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />
            <motion.div
              className="relative flex flex-col items-center justify-center h-full gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`font-display text-3xl tracking-widest transition-colors ${
                      location.pathname === link.path
                        ? 'text-titan-silver'
                        : 'text-white hover:text-titan-silver'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Auth/User Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4 flex flex-col items-center gap-4"
              >
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" onClick={() => dispatch(closeMobileMenu())}>
                      <Button variant="outline">Dashboard</Button>
                    </Link>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        dispatch(closeMobileMenu());
                        handleLogout();
                      }}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => { dispatch(closeMobileMenu()); dispatch(openAuthModal()); }}>
                    Join Now
                  </Button>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

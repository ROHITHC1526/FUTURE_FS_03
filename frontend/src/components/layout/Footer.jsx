import { Link } from 'react-router-dom';
import { FaInstagram, FaYoutube, FaLinkedinIn, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 border-t border-gray-600/30 noise-overlay">
      <div className="container-titan py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
                <rect x="2" y="14" width="36" height="4" rx="1" fill="#C0C0C0" />
                <rect x="6" y="8" width="6" height="16" rx="2" fill="#C0C0C0" />
                <rect x="28" y="8" width="6" height="16" rx="2" fill="#C0C0C0" />
                <rect x="2" y="10" width="4" height="12" rx="1" fill="#E8E8E8" />
                <rect x="34" y="10" width="4" height="12" rx="1" fill="#E8E8E8" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-[0.2em]">TITAN</span>
                <span className="font-heading text-[0.5rem] tracking-[0.35em] text-titan-silver -mt-1">FITNESS</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Transform your body into your greatest achievement. AI-powered fitness,
              nutrition, and transformation tracking for the modern athlete.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: FaInstagram, href: '#' },
                { Icon: FaYoutube, href: '#' },
                { Icon: FaLinkedinIn, href: '#' },
                { Icon: FaTwitter, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-lg border border-gray-600 flex items-center justify-center text-gray-400 hover:text-titan-silver hover:border-titan-silver hover:bg-titan-silver/5 transition-all duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider mb-6 text-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Programs', path: '/workouts' },
                { label: 'Membership', path: '/membership' },
                { label: 'Trainers', path: '/trainers' },
                { label: 'Success Stories', path: '/success-stories' },
                { label: 'Blog', path: '/blog' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-titan-silver transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider mb-6 text-white">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                'Personal Training',
                'Nutrition Coaching',
                'Body Transformation',
                'Group Classes',
                'Online Coaching',
                'Competition Prep',
              ].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm cursor-default hover:text-titan-silver transition-colors">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-bold uppercase tracking-wider mb-6 text-white">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="h-5 w-5 text-titan-silver mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Fitness Avenue, MG Road,<br />
                  Bangalore, Karnataka 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="h-5 w-5 text-titan-silver shrink-0" />
                <a href="tel:+917036636671" className="text-gray-400 text-sm hover:text-titan-silver transition-colors">
                  +91 70366 36671
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="h-5 w-5 text-titan-silver shrink-0" />
                <a href="mailto:info@titanfitness.com" className="text-gray-400 text-sm hover:text-titan-silver transition-colors">
                  info@titanfitness.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-gray-400 text-xs font-heading uppercase tracking-wider mb-2">
                Operating Hours
              </p>
              <p className="text-gray-300 text-sm">Mon – Sat: 5:00 AM – 11:00 PM</p>
              <p className="text-gray-300 text-sm">Sunday: 6:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider my-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-gray-400 text-sm">© {currentYear} TITAN FITNESS. All rights reserved.</span>
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              to="/privacy-policy"
              className="text-gray-400 text-sm hover:text-titan-silver transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              to="/terms-of-service"
              className="text-gray-400 text-sm hover:text-titan-silver transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              to="/refund-policy"
              className="text-gray-400 text-sm hover:text-titan-silver transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>


      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/7036636671?text=Hi%20TITAN%20FITNESS!%20I'm%20interested%20in%20learning%20more."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="h-7 w-7 text-white" />
      </a>
    </footer>
  );
}

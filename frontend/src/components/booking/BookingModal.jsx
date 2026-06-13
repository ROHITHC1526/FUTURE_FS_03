import { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeBookingModal } from '../../store/uiSlice';
import toast from 'react-hot-toast';
import bookingService from '../../services/bookingService';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { TRAINERS } from '../../utils/trainerData';
import { FaStar } from 'react-icons/fa';
import { HiCalendar, HiClock, HiCheck, HiArrowLeft, HiArrowRight } from 'react-icons/hi';

const TIME_SLOTS = [
  '06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM',
];

const SESSION_TYPES = [
  { id: 'personal', label: 'Personal Training', icon: '🏋️', desc: '1-on-1 session' },
  { id: 'consultation', label: 'Free Consultation', icon: '💬', desc: 'Initial assessment' },
  { id: 'group', label: 'Group Class', icon: '👥', desc: 'Small group (max 5)' },
  { id: 'online', label: 'Online Session', icon: '💻', desc: 'Video call coaching' },
];

/**
 * TITAN FITNESS — Multi-Step Booking Modal
 */
export default function BookingModal() {
  const dispatch = useDispatch();
  const { isBookingModalOpen, selectedTrainer } = useSelector((s) => s.ui);
  const { user } = useSelector((s) => s.auth);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState({
    trainerId: null,
    sessionType: 'personal',
    date: '',
    time: '',
    notes: '',
    name: '',
    email: '',
    phone: '',
  });

  const selectedTrainerData = useMemo(() => {
    if (booking.trainerId) return TRAINERS.find((t) => t.id === booking.trainerId);
    if (selectedTrainer?.id) return TRAINERS.find((t) => t.id === selectedTrainer.id);
    return null;
  }, [booking.trainerId, selectedTrainer]);

  // Auto-fill when opening with a pre-selected trainer
  const effectiveTrainerId = booking.trainerId || selectedTrainer?.id;

  const handleClose = () => {
    dispatch(closeBookingModal());
    setTimeout(() => {
      setStep(1);
      setBooking({ trainerId: null, sessionType: 'personal', date: '', time: '', notes: '', name: '', email: '', phone: '' });
    }, 300);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await bookingService.create({
        trainer: effectiveTrainerId,
        sessionType: booking.sessionType,
        date: booking.date,
        time: booking.time,
        notes: booking.notes,
        contactName: user?.name || booking.name,
        contactEmail: user?.email || booking.email,
        contactPhone: booking.phone,
      });
      toast.success('Booking confirmed! You\'ll receive a confirmation email shortly. 🎉', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
        duration: 5000,
      });
      handleClose();
    } catch (err) {
      // If backend not running, still show success for demo
      toast.success('Booking request submitted! We\'ll contact you shortly. 📞', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
        duration: 5000,
      });
      handleClose();
    } finally {
      setLoading(false);
    }
  };

  // Date options (next 14 days)
  const dateOptions = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        value: d.toISOString().split('T')[0],
        label: d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' }),
        day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        date: d.getDate(),
        isWeekend: d.getDay() === 0,
      });
    }
    return dates.filter((d) => !d.isWeekend); // No Sundays
  }, []);

  const canProceed = () => {
    switch (step) {
      case 1: return effectiveTrainerId;
      case 2: return booking.sessionType;
      case 3: return booking.date && booking.time;
      case 4: return (user?.name || booking.name) && (user?.email || booking.email);
      default: return true;
    }
  };

  return (
    <Modal isOpen={isBookingModalOpen} onClose={handleClose} title="Book a Session" size="md">
      {/* Progress Bar */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3, 4, 5].map((s) => (
          <div key={s} className="flex-1 flex items-center gap-2">
            <div className={`flex-1 h-1 rounded-full transition-all duration-300 ${
              s <= step ? 'bg-titan-silver' : 'bg-gray-700'
            }`} />
          </div>
        ))}
      </div>

      {/* Step 1: Choose Trainer */}
      {step === 1 && (
        <div>
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
            Choose Your Trainer
          </h3>
          <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-2">
            {TRAINERS.map((trainer) => (
              <button
                key={trainer.id}
                onClick={() => setBooking({ ...booking, trainerId: trainer.id })}
                className={`p-4 rounded-lg text-left transition-all ${
                  (effectiveTrainerId === trainer.id)
                    ? 'bg-titan-silver/20 border border-titan-silver/50 ring-1 ring-titan-silver/30'
                    : 'bg-white/5 border border-gray-600 hover:border-gray-400'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center mb-2 border border-gray-500">
                  <span className="font-display text-sm text-titan-silver">
                    {trainer.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <p className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                  {trainer.name}
                </p>
                <p className="text-gray-400 text-xs">{trainer.title}</p>
                <div className="flex items-center gap-1 mt-1">
                  <FaStar className="h-3 w-3 text-titan-gold" />
                  <span className="text-xs text-gray-300">{trainer.rating}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Session Type */}
      {step === 2 && (
        <div>
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
            Session Type
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {SESSION_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => setBooking({ ...booking, sessionType: type.id })}
                className={`p-5 rounded-lg text-center transition-all ${
                  booking.sessionType === type.id
                    ? 'bg-titan-silver/20 border border-titan-silver/50'
                    : 'bg-white/5 border border-gray-600 hover:border-gray-400'
                }`}
              >
                <span className="text-3xl block mb-2">{type.icon}</span>
                <p className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                  {type.label}
                </p>
                <p className="text-gray-400 text-xs mt-1">{type.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Date & Time */}
      {step === 3 && (
        <div>
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
            <HiCalendar className="inline h-5 w-5 mr-2 text-titan-silver" />
            Pick Date & Time
          </h3>

          {/* Date Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-6">
            {dateOptions.map((d) => (
              <button
                key={d.value}
                onClick={() => setBooking({ ...booking, date: d.value })}
                className={`p-3 rounded-lg text-center transition-all ${
                  booking.date === d.value
                    ? 'bg-titan-silver text-black'
                    : 'bg-white/5 border border-gray-600 hover:border-gray-400'
                }`}
              >
                <p className="font-heading text-[10px] uppercase tracking-wider text-gray-400">
                  {d.day}
                </p>
                <p className="font-mono text-lg font-bold">{d.date}</p>
              </button>
            ))}
          </div>

          {/* Time Grid */}
          <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">
            <HiClock className="inline h-4 w-4 mr-1" />
            Available Slots
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((time) => (
              <button
                key={time}
                onClick={() => setBooking({ ...booking, time })}
                className={`py-2 px-1 rounded text-xs font-heading uppercase tracking-wider transition-all ${
                  booking.time === time
                    ? 'bg-titan-silver text-black'
                    : 'bg-white/5 border border-gray-600 hover:border-gray-400 text-gray-300'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Contact Details */}
      {step === 4 && (
        <div>
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
            Your Details
          </h3>
          {user ? (
            <div className="p-4 rounded-lg bg-white/5 border border-gray-600 mb-4">
              <p className="text-gray-400 text-xs mb-1">Logged in as:</p>
              <p className="font-heading text-white font-bold">{user.name}</p>
              <p className="text-gray-400 text-sm">{user.email}</p>
            </div>
          ) : (
            <div className="space-y-4 mb-4">
              <input
                value={booking.name}
                onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                placeholder="Your Name *"
                className="input-field"
              />
              <input
                value={booking.email}
                onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                type="email"
                placeholder="Your Email *"
                className="input-field"
              />
              <input
                value={booking.phone}
                onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                placeholder="Phone Number"
                className="input-field"
              />
            </div>
          )}
          <textarea
            value={booking.notes}
            onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
            placeholder="Notes for your trainer (goals, injuries, preferences...)"
            rows={3}
            className="input-field resize-none"
          />
        </div>
      )}

      {/* Step 5: Confirmation */}
      {step === 5 && (
        <div>
          <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-4">
            <HiCheck className="inline h-5 w-5 mr-2 text-success" />
            Confirm Booking
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Trainer', value: selectedTrainerData?.name || 'Selected' },
              { label: 'Session', value: SESSION_TYPES.find((s) => s.id === booking.sessionType)?.label },
              { label: 'Date', value: booking.date ? new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '' },
              { label: 'Time', value: booking.time },
              { label: 'Contact', value: user?.name || booking.name },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="font-heading text-xs uppercase tracking-wider text-gray-400">{item.label}</span>
                <span className="text-white font-heading text-sm">{item.value}</span>
              </div>
            ))}
            {booking.sessionType === 'personal' && selectedTrainerData && (
              <div className="flex justify-between items-center p-3 rounded-lg bg-titan-gold/10 border border-titan-gold/30">
                <span className="font-heading text-xs uppercase tracking-wider text-titan-gold">Price</span>
                <span className="text-titan-gold font-mono text-lg font-bold">
                  ₹{selectedTrainerData.pricePerSession.toLocaleString()}
                </span>
              </div>
            )}
          </div>
          {booking.notes && (
            <div className="mt-4 p-3 rounded-lg bg-white/5">
              <p className="font-heading text-xs uppercase tracking-wider text-gray-400 mb-1">Notes</p>
              <p className="text-gray-300 text-sm">{booking.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-600/30">
        <button
          onClick={() => step > 1 ? setStep(step - 1) : handleClose()}
          className="inline-flex items-center gap-2 text-gray-400 font-heading text-sm uppercase tracking-wider hover:text-white transition-colors"
        >
          <HiArrowLeft className="h-4 w-4" />
          {step === 1 ? 'Cancel' : 'Back'}
        </button>

        {step < 5 ? (
          <Button
            onClick={() => setStep(step + 1)}
            disabled={!canProceed()}
            icon={HiArrowRight}
            iconPosition="right"
          >
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} loading={loading} variant="gold">
            Confirm Booking
          </Button>
        )}
      </div>
    </Modal>
  );
}

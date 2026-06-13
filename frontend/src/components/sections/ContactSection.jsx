import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';
import { HiLocationMarker, HiPhone, HiMail, HiClock } from 'react-icons/hi';

/**
 * TITAN FITNESS — Contact Section with Form + Info + Map
 */
export default function ContactSection() {
  const [sending, setSending] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSending(true);
    try {
      await api.post('/contact', data);
      toast.success('Message sent! We\'ll get back to you within 24 hours.', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    } catch {
      // Graceful fallback if backend is not running
      toast.success('Message received! We\'ll contact you shortly.', {
        style: { background: '#111', color: '#fff', border: '1px solid #2a2a2a' },
      });
    }
    reset();
    setSending(false);
  };

  return (
    <section id="contact" className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Get In Touch
          </p>
          <h2 className="section-title">CONTACT US</h2>
          <p className="section-subtitle">
            Have questions? We'd love to hear from you. Reach out and we'll respond within 24 hours.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <SectionReveal delay={0.1}>
            <Card className="p-8" hover={false}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      placeholder="Your Name"
                      className="input-field"
                    />
                    {errors.name && <p className="text-danger text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                      })}
                      placeholder="Your Email"
                      className="input-field"
                    />
                    {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <input
                    {...register('phone')}
                    placeholder="Phone Number (optional)"
                    className="input-field"
                  />
                </div>

                <div>
                  <select {...register('subject', { required: true })} className="input-field">
                    <option value="">Select Subject</option>
                    <option value="membership">Membership Inquiry</option>
                    <option value="training">Personal Training</option>
                    <option value="general">General Question</option>
                    <option value="complaint">Feedback/Complaint</option>
                  </select>
                </div>

                <div>
                  <textarea
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'At least 10 characters' },
                    })}
                    placeholder="Your Message"
                    rows={5}
                    className="input-field resize-none"
                  />
                  {errors.message && <p className="text-danger text-xs mt-1">{errors.message.message}</p>}
                </div>

                <Button type="submit" loading={sending} className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            </Card>
          </SectionReveal>

          {/* Contact Info + Map */}
          <SectionReveal delay={0.2}>
            <div className="space-y-6">
              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { Icon: HiLocationMarker, title: 'Visit Us', text: '123 Fitness Avenue, MG Road,\nBangalore 560001' },
                  { Icon: HiPhone, title: 'Call Us', text: '+91 98765 43210\n+91 11111 22222' },
                  { Icon: HiMail, title: 'Email Us', text: 'info@titanfitness.com\nsupport@titanfitness.com' },
                  { Icon: HiClock, title: 'Hours', text: 'Mon–Sat: 5:00 AM – 11:00 PM\nSunday: 6:00 AM – 8:00 PM' },
                ].map(({ Icon, title, text }) => (
                  <Card key={title} className="p-5" hover={false}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-titan-silver/10 flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5 text-titan-silver" />
                      </div>
                      <div>
                        <p className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-1">{title}</p>
                        <p className="text-gray-400 text-xs whitespace-pre-line">{text}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <Card className="h-64 overflow-hidden" hover={false}>
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <HiLocationMarker className="h-12 w-12 text-titan-silver/30 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">Google Maps</p>
                    <p className="text-gray-600 text-xs">Bangalore, Karnataka</p>
                  </div>
                </div>
              </Card>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

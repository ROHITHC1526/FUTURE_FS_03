import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { TRAINERS } from '../../utils/trainerData';
import { openBookingModal } from '../../store/uiSlice';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';
import { FaStar, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

/**
 * TITAN FITNESS — Trainers Section with Flip Cards
 */
export default function TrainersSection() {
  return (
    <section id="trainers" className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Expert Team
          </p>
          <h2 className="section-title">OUR TRAINERS</h2>
          <p className="section-subtitle">
            Certified professionals with decades of combined experience ready to guide your transformation.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer, index) => (
            <SectionReveal key={trainer.id} delay={index * 0.08}>
              <TrainerCard trainer={trainer} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainerCard({ trainer }) {
  const [flipped, setFlipped] = useState(false);
  const dispatch = useDispatch();

  return (
    <div
      className="relative h-[420px] perspective-1000 cursor-pointer group"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <Card className="h-full p-6 flex flex-col items-center justify-center text-center" hover={false}>
            {/* Avatar Placeholder */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center mb-4 border-2 border-titan-silver/30">
              <span className="font-display text-2xl text-titan-silver">
                {trainer.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>

            <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-1">
              {trainer.name}
            </h3>
            <p className="text-titan-silver text-sm font-heading mb-3">
              {trainer.title}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <FaStar className="h-4 w-4 text-titan-gold" />
              <span className="font-mono text-sm text-white">{trainer.rating}</span>
              <span className="text-gray-400 text-xs">({trainer.reviewCount})</span>
            </div>

            {/* Experience Badge */}
            <Badge variant="silver">{trainer.experience} Years Exp</Badge>

            {/* Specializations */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-4">
              {trainer.specializations.slice(0, 3).map((spec) => (
                <span
                  key={spec}
                  className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-300 font-heading uppercase tracking-wider"
                >
                  {spec}
                </span>
              ))}
            </div>
          </Card>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 backface-hidden [transform:rotateY(180deg)]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <Card className="h-full p-6 flex flex-col justify-between" hover={false} variant="featured">
            <div>
              <h3 className="font-heading text-lg font-bold uppercase tracking-wider text-white mb-3">
                {trainer.name}
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed mb-4">
                {trainer.bio}
              </p>

              {/* Achievements */}
              <div className="mb-4">
                <p className="font-heading text-xs uppercase tracking-wider text-titan-silver mb-2">
                  Achievements
                </p>
                <ul className="space-y-1">
                  {trainer.achievements.map((ach, i) => (
                    <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                      <span className="text-titan-silver mt-0.5">▹</span>
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div className="flex flex-wrap gap-1 mb-4">
                {trainer.certifications.map((cert) => (
                  <span key={cert} className="text-[9px] px-1.5 py-0.5 rounded bg-titan-silver/10 text-titan-silver font-mono">
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom */}
            <div>
              {/* Social Links */}
              <div className="flex gap-2 mb-3">
                {[FaInstagram, FaYoutube, FaLinkedinIn].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 rounded border border-gray-600 flex items-center justify-center text-gray-400 hover:text-titan-silver hover:border-titan-silver transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Icon className="h-3 w-3" />
                  </a>
                ))}
              </div>

              <Button
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(openBookingModal(trainer));
                }}
              >
                Book Session — ₹{trainer.pricePerSession.toLocaleString()}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

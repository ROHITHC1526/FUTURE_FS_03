import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { openBookingModal } from '../store/uiSlice';
import PageTransition from '../components/layout/PageTransition';
import SectionReveal from '../components/ui/SectionReveal';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength & Power',
    icon: '🏋️',
    level: 'All Levels',
    duration: '60 min',
    frequency: '4x / week',
    description: 'Build raw strength with compound lifts, progressive overload, and periodized training. Perfect for powerlifters and anyone looking to get stronger.',
    features: ['Squat, Bench, Deadlift focus', 'Progressive overload tracking', 'Deload weeks built in', 'Strength testing every 8 weeks'],
    color: 'from-red-500/20 to-red-900/20',
  },
  {
    id: 'hiit',
    title: 'Cardio & HIIT',
    icon: '🔥',
    level: 'Intermediate',
    duration: '45 min',
    frequency: '3x / week',
    description: 'High-intensity interval training designed to torch fat, boost cardiovascular fitness, and improve endurance. Expect to sweat.',
    features: ['Heart rate zone training', 'Tabata & circuit formats', 'Calorie burn tracking', 'Recovery protocols'],
    color: 'from-orange-500/20 to-orange-900/20',
  },
  {
    id: 'bodybuilding',
    title: 'Bodybuilding',
    icon: '💪',
    level: 'Intermediate+',
    duration: '75 min',
    frequency: '5x / week',
    description: 'Hypertrophy-focused training with split routines, mind-muscle connection, and progressive volume. Sculpt your ideal physique.',
    features: ['Push/Pull/Legs split', 'Volume periodization', 'Posing practice', 'Contest prep available'],
    color: 'from-purple-500/20 to-purple-900/20',
  },
  {
    id: 'crossfit',
    title: 'CrossFit / Functional',
    icon: '🤸',
    level: 'All Levels',
    duration: '60 min',
    frequency: '5x / week',
    description: 'Constantly varied functional movements at high intensity. Build a well-rounded fitness base with Olympic lifts, gymnastics, and cardio.',
    features: ['WOD programming', 'Olympic lifting coaching', 'Gymnastics skills', 'Community leaderboard'],
    color: 'from-blue-500/20 to-blue-900/20',
  },
  {
    id: 'yoga',
    title: 'Yoga & Flexibility',
    icon: '🧘',
    level: 'Beginner',
    duration: '60 min',
    frequency: '3x / week',
    description: 'Improve flexibility, mobility, and mental clarity with guided yoga sessions. From power yoga to restorative, we have it all.',
    features: ['Vinyasa & Hatha styles', 'Breathwork sessions', 'Meditation included', 'Flexibility benchmarks'],
    color: 'from-teal-500/20 to-teal-900/20',
  },
  {
    id: 'combat',
    title: 'Combat & MMA',
    icon: '🥊',
    level: 'All Levels',
    duration: '60 min',
    frequency: '3x / week',
    description: 'Learn striking, grappling, and self-defense while getting an incredible workout. Martial arts training for fitness enthusiasts.',
    features: ['Boxing fundamentals', 'Kickboxing combos', 'Self-defense basics', 'Sparring available'],
    color: 'from-red-600/20 to-red-950/20',
  },
];

export default function WorkoutsPage() {
  const [activeProgram, setActiveProgram] = useState(null);
  const dispatch = useDispatch();

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 bg-black noise-overlay">
        <div className="container-titan text-center">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver mb-4">
              Train Like a Titan
            </p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wider mb-4">
              PROGRAMS
            </h1>
            <p className="font-body text-gray-200 text-lg max-w-2xl mx-auto font-light">
              World-class training programs designed by certified coaches. Find the perfect program to match your goals.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-gray-900 noise-overlay">
        <div className="container-titan">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((program, index) => (
              <SectionReveal key={program.id} delay={index * 0.08}>
                <Card
                  className="p-0 overflow-hidden h-full flex flex-col cursor-pointer"
                  onClick={() => setActiveProgram(activeProgram === program.id ? null : program.id)}
                >
                  {/* Header Gradient */}
                  <div className={`h-32 bg-gradient-to-br ${program.color} flex items-center justify-center relative`}>
                    <span className="text-6xl">{program.icon}</span>
                    <div className="absolute top-3 right-3">
                      <Badge variant="silver">{program.level}</Badge>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white mb-2">
                      {program.title}
                    </h3>

                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-gray-400 text-xs">⏱ {program.duration}</span>
                      <span className="text-gray-400 text-xs">📅 {program.frequency}</span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-4">
                      {program.description}
                    </p>

                    {/* Expandable Features */}
                    {activeProgram === program.id && (
                      <div className="mt-2 pt-4 border-t border-gray-600/30 space-y-2 animate-in fade-in">
                        <p className="font-heading text-xs uppercase tracking-wider text-titan-silver mb-2">
                          What's Included
                        </p>
                        {program.features.map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            <span className="text-success">✓</span> {f}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-gray-600/30">
                      <Button
                        size="sm"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(openBookingModal());
                        }}
                      >
                        Start This Program
                      </Button>
                    </div>
                  </div>
                </Card>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
      {/* Gym Body Inspiration Gallery */}
      <section className="section-padding bg-black noise-overlay">
        <div className="container-titan">
          <SectionReveal>
            <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
              Build Your Dream Physique
            </p>
            <h2 className="section-title">BULKING & STRENGTH</h2>
            <p className="section-subtitle">
              Train hard, eat right, transform. Our members push boundaries every day.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { src: '/images/gym/deadlift.png', title: 'Heavy Deadlifts', desc: 'Raw power & full-body strength' },
              { src: '/images/gym/bicep_curl.png', title: 'Arm Day', desc: 'Massive arms, serious gains' },
              { src: '/images/gym/squat.png', title: 'Leg Day', desc: 'Never skip leg day at TITAN' },
              { src: '/images/gym/bodybuilder.png', title: 'Peak Physique', desc: 'Competition-ready conditioning' },
            ].map((img, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="relative group overflow-hidden rounded-xl border border-gray-700/30">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-72 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white mb-1">
                      {img.title}
                    </h3>
                    <p className="text-gray-300 text-sm">{img.desc}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

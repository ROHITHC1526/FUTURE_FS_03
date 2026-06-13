import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from '../../utils/constants';
import Card from '../ui/Card';
import SectionReveal from '../ui/SectionReveal';
import { FaStar } from 'react-icons/fa';

/**
 * TITAN FITNESS — Testimonials Section
 */
export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-black noise-overlay">
      <div className="container-titan">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Member Voices
          </p>
          <h2 className="section-title">TESTIMONIALS</h2>
          <p className="section-subtitle">
            Hear from our members who have transformed their lives at TITAN FITNESS.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {TESTIMONIALS.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <Card className="p-6 h-full flex flex-col" hover={false}>
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating ? 'text-titan-gold' : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-600/30">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-titan-silver/30 to-gray-600 flex items-center justify-center shrink-0">
                      <span className="font-display text-sm text-titan-silver">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-400 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </SectionReveal>
      </div>
    </section>
  );
}

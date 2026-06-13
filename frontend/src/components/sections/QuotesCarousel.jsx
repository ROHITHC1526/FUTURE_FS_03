import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { QUOTES } from '../../utils/constants';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — Motivational Quotes Carousel
 */
export default function QuotesCarousel() {
  return (
    <section className="relative py-20 bg-black noise-overlay">
      <SectionReveal>
        <div className="container-titan max-w-4xl">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            loop={true}
            speed={800}
            className="quotes-swiper"
          >

            {QUOTES.map((quote, index) => (
              <SwiperSlide key={index}>
                <div className="text-center py-8 px-4">
                  <svg className="w-10 h-10 mx-auto mb-6 text-titan-silver opacity-30" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.983 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                  </svg>
                  <p className="font-body text-xl sm:text-2xl md:text-3xl text-white font-light leading-relaxed italic mb-6">
                    "{quote.text}"
                  </p>
                  <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver">
                    — {quote.author}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </SectionReveal>
    </section>
  );
}

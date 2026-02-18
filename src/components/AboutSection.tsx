import React from 'react';
import { motion } from 'framer-motion';
import oneSummerLogo from '../assets/images/One-Summer-Logo.png';

const AboutSection: React.FC = () => {
  const stats = [
    { label: 'Location', value: 'San Agustin, Iba', sublabel: 'Zambales', icon: '📍' },
    { label: 'Services', value: '3 Types', sublabel: 'Available', icon: '🏛️' },
    { label: 'Developer', value: 'OneSummer', sublabel: 'Development Corp.', icon: '🏗️' },
  ];

  return (
    <section id="about" className="section-padding bg-park-cream relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-park-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-park-tan/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3 mb-6"
            >
              <div className="w-10 h-[2px] bg-park-gold" />
              <span className="font-body text-sm font-bold text-park-gold tracking-widest uppercase">About Us</span>
            </motion.div>

            <h2 className="section-heading">
              A Peaceful{' '}
              <span className="gradient-text">Resting Place</span>
              <br />for Your Loved Ones
            </h2>

            <p className="font-body text-base md:text-lg text-park-warm-gray leading-relaxed mb-6">
              Parke de San Agustin Memorial Park is a modern and dignified memorial park located
              in the serene community of San Agustin, Iba, Zambales. We provide a peaceful and
              well-maintained sanctuary where families can honor and remember their departed loved ones.
            </p>

            <p className="font-body text-base md:text-lg text-park-warm-gray leading-relaxed mb-8">
              A proud project of <strong className="text-park-brown">OneSummer Development Corp.</strong>,
              our memorial park offers a variety of lot options — from elegant Estates and traditional
              Lawn Lots to a dedicated Pet Memorial Sanctuary — ensuring every family finds the perfect
              resting place for their beloved.
            </p>

            {/* Features list */}
            <div className="space-y-3 mb-8">
              {[
                'Well-maintained and beautifully landscaped grounds',
                'Secure and peaceful environment',
                'Dedicated areas for humans and pets',
                'Flexible payment options available',
                'Brokers, agents, and property specialists welcome',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <svg className="w-5 h-5 text-park-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="font-body text-park-brown-dark text-sm md:text-base">{feature}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <a href="/services" className="btn-primary">
                View Our Services
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main visual - Elegant styled card instead of SVG */}
            <div className="relative">
              {/* Decorative background shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-park-gold/10 via-park-tan/5 to-transparent rounded-3xl" />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-park-brown/10 border border-park-tan/20">
                {/* Top header strip */}
                <div className="bg-gradient-to-r from-park-brown-dark via-park-brown to-park-brown-dark p-4 sm:p-6 text-center">
                  <p className="font-display text-lg sm:text-xl md:text-2xl font-bold text-white">
                    Parke de San Agustin
                  </p>
                  <p className="font-body text-xs text-park-gold tracking-[0.2em] uppercase mt-1">
                    Memorial Park
                  </p>
                </div>

                {/* Body content */}
                <div className="bg-gradient-to-b from-white to-park-cream p-4 sm:p-6 md:p-8">
                  {/* Quote */}
                  <div className="text-center mb-6 pb-6 border-b border-park-tan/20">
                    <svg className="w-8 h-8 text-park-gold/30 mx-auto mb-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="font-display italic text-park-brown/70 text-sm md:text-base leading-relaxed">
                      "A sacred space where love endures, memories are cherished, and families find peace."
                    </p>
                  </div>

                  {/* Key info grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-park-beige/50">
                      <p className="text-2xl mb-1">🌿</p>
                      <p className="font-display text-sm font-bold text-park-brown-dark">Landscaped</p>
                      <p className="font-body text-xs text-park-warm-gray">Grounds</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-park-beige/50">
                      <p className="text-2xl mb-1">🔒</p>
                      <p className="font-display text-sm font-bold text-park-brown-dark">Secure</p>
                      <p className="font-body text-xs text-park-warm-gray">24/7</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-park-beige/50">
                      <p className="text-2xl mb-1">🙏</p>
                      <p className="font-display text-sm font-bold text-park-brown-dark">Peaceful</p>
                      <p className="font-body text-xs text-park-warm-gray">Environment</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-park-beige/50">
                      <p className="text-2xl mb-1">💳</p>
                      <p className="font-display text-sm font-bold text-park-brown-dark">Flexible</p>
                      <p className="font-body text-xs text-park-warm-gray">Payment Plans</p>
                    </div>
                  </div>

                  {/* Location tag */}
                  <div className="mt-6 flex items-center justify-center gap-2 text-park-warm-gray">
                    <svg className="w-4 h-4 text-park-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="font-body text-sm">San Agustin, Iba, Zambales</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards - hidden on mobile, shown on md+ */}
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.15 }}
                className={`absolute hidden md:block warm-card shadow-lg ${
                  index === 0 ? '-top-4 -left-4 p-4' :
                  index === 1 ? 'top-1/2 -right-4 -translate-y-1/2 p-4' :
                  '-bottom-8 -left-4 p-4'
                }`}
              >
                {stat.label === 'Developer' ? (
                  <img src={oneSummerLogo} alt="OneSummer Development Corp." className="h-20 w-auto object-contain" />
                ) : (
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{stat.icon}</span>
                    <div>
                      <p className="font-display text-base md:text-lg font-bold text-park-brown-dark leading-tight">{stat.value}</p>
                      <p className="font-body text-[10px] text-park-warm-gray">{stat.sublabel}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

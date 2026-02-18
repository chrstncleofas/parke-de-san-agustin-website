import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logo from '../assets/images/New-Logo-PDSA.png';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Rich gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-park-brown-deep via-[#3a2a1d] to-park-brown-dark" />
        {/* Subtle texture overlay for depth */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Radial warm glow accents */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(196, 169, 106, 0.12) 0%, transparent 60%), 
                              radial-gradient(ellipse at 80% 30%, rgba(184, 168, 138, 0.08) 0%, transparent 50%),
                              radial-gradient(ellipse at 50% 80%, rgba(196, 169, 106, 0.06) 0%, transparent 40%)`,
          }}
        />
        {/* Vignette effect */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(20,12,8,0.4) 100%)',
        }} />
        {/* Bottom gradient fade to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-park-cream via-park-cream/50 to-transparent" />
      </div>

      {/* Floating decorative particles */}
      <motion.div animate={{ y: [-8, 12, -8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-[20%] left-[8%] w-2 h-2 bg-park-gold/30 rounded-full" />
      <motion.div animate={{ y: [-8, 12, -8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute top-[30%] left-[85%] w-3 h-3 bg-park-gold/30 rounded-full" />
      <motion.div animate={{ y: [-8, 12, -8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }} className="absolute top-[60%] left-[12%] w-1.5 h-1.5 bg-park-gold/30 rounded-full" />
      <motion.div animate={{ y: [-8, 12, -8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute top-[45%] left-[90%] w-2 h-2 bg-park-gold/30 rounded-full" />
      <motion.div animate={{ y: [-8, 12, -8], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }} className="absolute top-[75%] left-[75%] w-1 h-1 bg-park-gold/30 rounded-full" />

      {/* Main Content */}
      <div className="relative z-10 container-custom text-center px-4 sm:px-6">
        {/* Logo with white glow instead of flat invert */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Soft glow behind logo */}
            <div className="absolute inset-0 blur-2xl bg-white/10 rounded-full scale-150" />
            <img
              src={logo}
              alt="Parke de San Agustin Memorial Park"
              className="relative h-24 sm:h-32 md:h-44 lg:h-52 w-auto object-contain"
              style={{
                filter: 'brightness(0) invert(1) drop-shadow(0 2px 8px rgba(196,169,106,0.3))',
              }}
            />
          </div>
        </motion.div>

        {/* Park Name - explicit text branding */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide">
            Parke de San Agustin
          </h1>
          <p className="font-body text-sm md:text-base text-park-gold/80 tracking-[0.25em] uppercase mt-2">
            Memorial Park
          </p> */}
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-park-gold/50" />
          <div className="w-1.5 h-1.5 bg-park-gold/60 rounded-full" />
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-park-gold/50" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-display italic text-base sm:text-lg md:text-xl lg:text-2xl text-white/60 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed"
        >
          &ldquo;Hindi ako mapapanatag, hangga&apos;t hindi mahimlay Sayo.&rdquo;
          <span className="block text-sm text-park-tan/50 mt-3 not-italic font-body">— San Agustin</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-park-gold to-park-tan text-park-brown-deep font-body font-bold rounded-lg shadow-lg shadow-park-gold/20 hover:shadow-park-gold/40 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
            >
              Explore Services
            </motion.button>
          </Link>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 sm:py-3.5 border border-white/25 text-white/90 font-body font-bold rounded-lg backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-sm sm:text-base"
            >
              Contact Us
            </motion.button>
          </Link>
        </motion.div>

        {/* Services quick badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-6"
        >
          {[
            { icon: '🏠', label: 'Estates' },
            { icon: '🌿', label: 'Lawn Lots' },
            { icon: '🐾', label: 'Pet Memorial' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 + index * 0.12 }}
              className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <span className="text-sm sm:text-base">{item.icon}</span>
              <span className="font-body text-xs sm:text-sm text-white/70 tracking-wide">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center space-y-2"
        >
          <span className="text-white/30 text-xs font-body tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 bg-white/40 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

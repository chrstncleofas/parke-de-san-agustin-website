import React from 'react';
import { motion } from 'framer-motion';

const SiteMapSection: React.FC = () => {
  const areas = [
    {
      name: 'Estates Area',
      description: 'Premium family lots with spacious layouts',
      color: 'bg-park-brown/20 border-park-brown',
      icon: '🏠',
    },
    {
      name: 'Lawn Lots Area',
      description: 'Traditional ground-level memorial lots',
      color: 'bg-green-800/10 border-green-800/40',
      icon: '🌿',
    },
    {
      name: 'Pet Memorial Sanctuary',
      description: 'Dedicated area for beloved pets',
      color: 'bg-park-gold/15 border-park-gold',
      icon: '🐾',
    },
    {
      name: 'Chapel & Facilities',
      description: 'Prayer area and visitor facilities',
      color: 'bg-blue-500/10 border-blue-500/40',
      icon: '⛪',
    },
  ];

  return (
    <section id="site-map" className="section-padding bg-park-cream">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-[2px] bg-park-gold" />
            <span className="font-body text-sm font-bold text-park-gold tracking-widest uppercase">Site Map</span>
            <div className="w-10 h-[2px] bg-park-gold" />
          </div>
          <h2 className="section-heading text-center">
            Park{' '}
            <span className="gradient-text">Layout</span>
          </h2>
          <p className="section-subheading mx-auto text-center">
            Explore the layout of Parke de San Agustin Memorial Park and discover our different sections.
          </p>
        </motion.div>

        {/* Site Map Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="relative warm-card p-4 sm:p-6 md:p-8 overflow-hidden">
            {/* Schematic park layout */}
            <div className="aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/7] bg-gradient-to-br from-park-cream to-park-beige rounded-xl border border-park-tan/20 relative overflow-hidden">
              {/* Park boundary */}
              <div className="absolute inset-3 sm:inset-4 md:inset-8 border-2 border-park-brown/20 rounded-lg">
                {/* Gate entrance */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-park-cream px-4 py-1">
                  <span className="font-display text-[10px] sm:text-xs md:text-sm text-park-brown font-bold">Main Entrance</span>
                </div>

                {/* Estates section */}
                <div className="absolute top-[8%] left-[5%] w-[40%] h-[40%] bg-park-brown/10 border border-park-brown/30 rounded-lg flex items-center justify-center group hover:bg-park-brown/15 transition-colors cursor-default">
                  <div className="text-center">
                    <span className="text-xl sm:text-2xl md:text-3xl block mb-1">🏠</span>
                    <span className="font-display text-[10px] sm:text-xs md:text-sm text-park-brown font-bold">Estates</span>
                  </div>
                </div>

                {/* Lawn lots section */}
                <div className="absolute top-[8%] right-[5%] w-[45%] h-[55%] bg-green-800/10 border border-green-800/20 rounded-lg flex items-center justify-center group hover:bg-green-800/[0.12] transition-colors cursor-default">
                  <div className="text-center">
                    <span className="text-xl sm:text-2xl md:text-3xl block mb-1">🌿</span>
                    <span className="font-display text-[10px] sm:text-xs md:text-sm text-green-800/70 font-bold">Lawn Lots</span>
                  </div>
                </div>

                {/* Pet memorial */}
                <div className="absolute bottom-[8%] left-[5%] w-[35%] h-[35%] bg-park-gold/10 border border-park-gold/30 rounded-lg flex items-center justify-center group hover:bg-park-gold/15 transition-colors cursor-default">
                  <div className="text-center">
                    <span className="text-xl sm:text-2xl md:text-3xl block mb-1">🐾</span>
                    <span className="font-display text-[10px] sm:text-xs md:text-sm text-park-gold font-bold">Pet Sanctuary</span>
                  </div>
                </div>

                {/* Chapel */}
                <div className="absolute bottom-[8%] right-[15%] w-[25%] h-[28%] bg-blue-500/5 border border-blue-500/20 rounded-lg flex items-center justify-center group hover:bg-blue-500/10 transition-colors cursor-default">
                  <div className="text-center">
                    <span className="text-lg sm:text-xl md:text-2xl block mb-1">⛪</span>
                    <span className="font-display text-[10px] sm:text-xs md:text-sm text-blue-600/60 font-bold">Chapel</span>
                  </div>
                </div>

                {/* Pathways */}
                <div className="absolute top-[48%] left-[5%] right-[5%] h-[4%] bg-park-tan/20 rounded-full" />
                <div className="absolute top-[8%] left-[48%] w-[4%] h-[84%] bg-park-tan/20 rounded-full" />
              </div>

              {/* Compass */}
              <div className="absolute bottom-3 right-3 md:bottom-6 md:right-6 text-park-brown/30">
                <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1" />
                  <text x="20" y="8" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="serif">N</text>
                  <line x1="20" y1="10" x2="20" y2="30" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="0.5" />
                  <polygon points="20,10 18,16 22,16" fill="currentColor" opacity="0.5" />
                </svg>
              </div>
            </div>

            {/* Note */}
            <p className="text-center font-body text-xs text-park-warm-gray/60 mt-4 italic">
              * This is a simplified layout. Visit us for the complete and detailed site map.
            </p>
          </div>
        </motion.div>

        {/* Legend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, index) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="warm-card p-4 flex items-start space-x-3"
            >
              <div className={`w-4 h-4 rounded border-2 flex-shrink-0 mt-1 ${area.color}`} />
              <div>
                <h4 className="font-display text-sm font-bold text-park-brown-dark flex items-center space-x-2">
                  <span>{area.icon}</span>
                  <span>{area.name}</span>
                </h4>
                <p className="font-body text-xs text-park-warm-gray mt-1">{area.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="font-body text-park-warm-gray mb-4">
            Want to see the complete site map and available lots?
          </p>
          <a href="/contact" className="btn-primary">
            Schedule a Site Visit
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SiteMapSection;

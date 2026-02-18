import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ServiceModal from './ServiceModal';

interface Service {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  features: string[];
  accent: string;
  image?: string;
}

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showServiceModal, setShowServiceModal] = useState(false);

  const services: Service[] = [
    {
      id: 1,
      title: 'Estates',
      subtitle: 'Premium Family Lots',
      description: 'Our Estate lots offer spacious and premium locations within the memorial park, designed for families who desire an elegant and distinguished resting place for their loved ones. Each estate features beautiful landscaping, dedicated pathways, and personalized memorial options.',
      icon: '🏠',
      accent: 'from-park-brown to-park-brown-dark',
      features: [
        'Spacious lot areas for families',
        'Premium locations within the park',
        'Beautiful landscaping and pathways',
        'Personalized memorial options',
        'Perpetual care and maintenance',
        'Flexible payment plans available',
      ],
    },
    {
      id: 2,
      title: 'Lawn Lots',
      subtitle: 'Traditional Memorial Lots',
      description: 'Our Lawn Lots provide a serene and well-maintained setting for traditional ground-level memorials. Set amidst lush green lawns and surrounded by nature, these lots offer a peaceful and dignified resting place that honors the memory of your departed loved ones.',
      icon: '🌿',
      accent: 'from-green-800 to-green-900',
      features: [
        'Traditional lawn-level memorial lots',
        'Well-maintained green grounds',
        'Peaceful and serene environment',
        'Various lot sizes available',
        'Perpetual care included',
        'Affordable payment options',
      ],
    },
    {
      id: 3,
      title: 'Pet Memorial Sanctuary',
      subtitle: 'For Your Beloved Companions',
      description: 'Our Pet Memorial Sanctuary is a dedicated and loving space for families to honor their beloved animal companions. Recognizing the deep bond between pets and their owners, this sanctuary provides a peaceful resting place where your furry, feathered, or scaled friends can be remembered with dignity.',
      icon: '🐾',
      accent: 'from-park-gold to-park-tan',
      features: [
        'Dedicated area for beloved pets',
        'Peaceful and loving environment',
        'Individual and shared lot options',
        'Beautiful memorial markers',
        'Well-maintained grounds',
        'A place to visit and remember',
      ],
    },
  ];

  const openServiceModal = (service: Service) => {
    setSelectedService(service);
    setShowServiceModal(true);
  };

  return (
    <section id="services" className="section-padding bg-park-beige relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-park-gold/5 rounded-full -translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-park-tan/5 rounded-full translate-x-1/2 blur-3xl" />

      <div className="container-custom relative">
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
            <span className="font-body text-sm font-bold text-park-gold tracking-widest uppercase">Our Services</span>
            <div className="w-10 h-[2px] bg-park-gold" />
          </div>
          <h2 className="section-heading text-center">
            What We{' '}
            <span className="gradient-text">Offer</span>
          </h2>
          <p className="section-subheading mx-auto text-center">
            We provide a variety of memorial options to honor your loved ones — including your beloved pets.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-12 sm:space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center"
            >
              {/* Image/Visual side - styled card instead of just emoji */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative group">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-park-brown/5">
                    <div className={`aspect-[4/3] bg-gradient-to-br ${service.accent} relative`}>
                      {/* Pattern overlay */}
                      <div className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20.5h-2zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H24v-2zm0 4h20v2H24v-2zm0 4h20v2H24v-2zm0 4h20v2H24v-2z' fill='%23ffffff' fill-opacity='0.08'/%3E%3C/svg%3E")`,
                        }}
                      />
                      {/* Content */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 sm:p-8">
                        <span className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4 drop-shadow-lg">{service.icon}</span>
                        <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-center">{service.title}</p>
                        <p className="font-body text-sm text-white/70 mt-2">{service.subtitle}</p>
                      </div>
                      {/* Bottom accent gradient */}
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-park-gold via-white/50 to-park-gold" />
                    </div>
                  </div>
                  {/* Hover glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-park-gold/0 via-park-gold/10 to-park-gold/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
                </div>
              </div>

              {/* Content side */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-3xl">{service.icon}</span>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-park-brown-dark">
                      {service.title}
                    </h3>
                    <p className="font-body text-sm text-park-gold font-medium">{service.subtitle}</p>
                  </div>
                </div>

                <p className="font-body text-base text-park-warm-gray leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                  {service.features.slice(0, 4).map((feature, fIndex) => (
                    <motion.div
                      key={fIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + fIndex * 0.1 }}
                      className="flex items-start space-x-2"
                    >
                      <svg className="w-4 h-4 text-park-gold mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-body text-sm text-park-brown-dark">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openServiceModal(service)}
                  className="btn-primary"
                >
                  Learn More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Modal */}
      <ServiceModal
        isOpen={showServiceModal}
        onClose={() => setShowServiceModal(false)}
        service={selectedService}
      />
    </section>
  );
};

export default ServicesSection;

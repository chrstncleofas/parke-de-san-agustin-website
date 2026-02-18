import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Modal from './Modal';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'success' | 'error'>('success');
  const [modalMessage, setModalMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (window.location.hostname === 'localhost') {
      console.log('Form data (dev mode):', formData);
      setModalType('success');
      setModalMessage('Thank you for your inquiry! We will get back to you soon.');
      setShowModal(true);
      setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
      return;
    }

    try {
      const form = e.target as HTMLFormElement;
      const formDataObj = new FormData(form);

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataObj as any).toString(),
      });

      setModalType('success');
      setModalMessage('Thank you for your inquiry! We will get back to you as soon as possible.');
      setShowModal(true);
      setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
    } catch (error) {
      setModalType('error');
      setModalMessage('Something went wrong. Please try again or contact us directly.');
      setShowModal(true);
    }
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Phone',
      value: '+63 917 142 7169',
      href: 'tel:+639171427169',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      value: 'parkedesanagustin@gmail.com',
      href: 'mailto:parkedesanagustin@gmail.com',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Location',
      value: 'San Agustin, Iba, Zambales',
      href: '#',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      label: 'Contact Person',
      value: 'Ms. Nel',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="section-padding bg-park-beige relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-park-gold/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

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
            <span className="font-body text-sm font-bold text-park-gold tracking-widest uppercase">Contact Us</span>
            <div className="w-10 h-[2px] bg-park-gold" />
          </div>
          <h2 className="section-heading text-center">
            Get In{' '}
            <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subheading mx-auto text-center">
            Interested in our services? Contact us today for inquiries, site visits, or more information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-2xl font-bold text-park-brown-dark mb-6">
              Contact Information
            </h3>

            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="flex items-start space-x-4 p-4 warm-card hover:shadow-lg transition-shadow group"
                >
                  <div className="p-2.5 rounded-lg bg-park-gold/10 text-park-gold group-hover:bg-park-gold/20 transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <p className="font-body text-xs text-park-warm-gray uppercase tracking-wider">{info.label}</p>
                    <p className="font-body text-park-brown-dark font-medium">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Media */}
            <div className="mb-8">
              <h4 className="font-display text-lg font-bold text-park-brown-dark mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                {/* Facebook */}
                <a
                  href="https://facebook.com/parkedesanagustin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 warm-card hover:shadow-lg transition-all text-park-brown hover:text-park-gold"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://instagram.com/parkedesanagustin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 warm-card hover:shadow-lg transition-all text-park-brown hover:text-park-gold"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mb-8 rounded-xl overflow-hidden shadow-md border border-park-tan/20">
              <div className="aspect-[16/9] bg-gradient-to-br from-park-cream to-park-beige flex items-center justify-center relative">
                <div className="text-center">
                  <svg className="w-10 h-10 text-park-brown/30 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="font-display text-sm font-bold text-park-brown/50">San Agustin, Iba, Zambales</p>
                  <p className="font-body text-xs text-park-warm-gray/50 mt-1">Visit us for a site tour</p>
                </div>
                {/* Decorative grid lines */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                  backgroundImage: 'linear-gradient(#5C4A3A 1px, transparent 1px), linear-gradient(90deg, #5C4A3A 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </div>

            {/* Broker notice */}
            <div className="p-4 rounded-xl bg-park-gold/10 border border-park-gold/20">
              <p className="font-body text-sm text-park-brown-dark font-medium">
                🤝 <strong>Brokers, Agents, and Property Specialists are welcome!</strong>
              </p>
              <p className="font-body text-xs text-park-warm-gray mt-1">
                Partner with us to offer premium memorial services to your clients.
              </p>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="warm-card p-4 sm:p-6 md:p-8">
              <h3 className="font-display text-xl font-bold text-park-brown-dark mb-6">
                Send Us a Message
              </h3>

              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="hidden">
                  <input name="bot-field" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-body text-sm text-park-brown-dark mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Juan Dela Cruz"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-park-brown-dark mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+63 9XX XXX XXXX"
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-sm text-park-brown-dark mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="juan@email.com"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="block font-body text-sm text-park-brown-dark mb-1.5">Inquiry Type</label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select an option</option>
                    <option value="estates">Estates</option>
                    <option value="lawn-lots">Lawn Lots</option>
                    <option value="pet-memorial">Pet Memorial Sanctuary</option>
                    <option value="site-visit">Schedule a Site Visit</option>
                    <option value="broker">Broker/Agent Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body text-sm text-park-brown-dark mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your inquiry..."
                    className="form-textarea"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full justify-center"
                >
                  Send Inquiry
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success/Error Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        type={modalType}
        message={modalMessage}
      />
    </section>
  );
};

export default ContactSection;

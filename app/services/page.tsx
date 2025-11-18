'use client';

import StickyHeader from '../components/StickyHeader';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Handshake, Target, BarChart3, Users, Rocket, Shield } from 'lucide-react';

const services = [
  {
    icon: Handshake,
    title: 'Strategic Partnership Development',
    description: 'Identify, evaluate, and establish strategic partnerships that align with your business objectives and growth goals.',
    features: [
      'Partner identification and evaluation',
      'Strategic alliance formation',
      'Partnership agreement negotiation',
      'Ongoing partnership management',
    ],
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Target,
    title: 'Business Growth Consulting',
    description: 'Expert guidance on scaling your business, entering new markets, and optimizing operations for sustainable growth.',
    features: [
      'Growth strategy development',
      'Market expansion planning',
      'Operational optimization',
      'Performance metrics and KPIs',
    ],
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Strategy',
    description: 'Leverage analytics and insights to make informed decisions and identify opportunities for business improvement.',
    features: [
      'Business intelligence analysis',
      'Market research and insights',
      'Competitive analysis',
      'ROI measurement and reporting',
    ],
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Users,
    title: 'Network Building',
    description: 'Access our extensive network of industry leaders, potential partners, and strategic connections.',
    features: [
      'Industry networking events',
      'Partner introductions',
      'Thought leadership access',
      'Community engagement',
    ],
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Rocket,
    title: 'Market Entry Strategy',
    description: 'Comprehensive support for entering new markets, including market analysis, partner identification, and launch planning.',
    features: [
      'Market opportunity assessment',
      'Entry strategy development',
      'Local partner identification',
      'Go-to-market planning',
    ],
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    icon: Shield,
    title: 'Partnership Management',
    description: 'Ongoing support and management to ensure your partnerships deliver maximum value and remain aligned with your goals.',
    features: [
      'Partnership health monitoring',
      'Performance optimization',
      'Conflict resolution',
      'Renewal and expansion planning',
    ],
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <StickyHeader />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to accelerate your business growth through strategic partnerships
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, transition: { duration: 0.2 } }}
                  className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className={`${service.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                    <Icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-green-600 mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology for delivering results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understand your business, goals, and challenges' },
              { step: '02', title: 'Strategy', desc: 'Develop customized partnership strategies' },
              { step: '03', title: 'Execution', desc: 'Implement and facilitate partnerships' },
              { step: '04', title: 'Optimize', desc: 'Monitor, measure, and optimize results' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-blue-600 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Schedule a free consultation to discuss how we can help your business grow
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-gray-100 transition-colors"
            >
              Schedule Consultation
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


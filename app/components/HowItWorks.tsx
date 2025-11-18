'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, ArrowRight, Upload, Settings, BarChart, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Initial Consultation',
    description: 'We assess your business needs, goals, and growth opportunities through a comprehensive consultation.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Strategic Planning',
    description: 'Develop a customized partnership strategy aligned with your business objectives and market position.',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    number: '03',
    icon: BarChart,
    title: 'Partnership Execution',
    description: 'Connect with strategic partners and implement solutions designed to accelerate your growth.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Ongoing Support',
    description: 'Continuous monitoring, optimization, and strategic guidance to ensure sustained success.',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our proven four-step process to establish strategic partnerships and drive growth
          </p>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-green-200 to-purple-200" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute top-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-blue-600 rounded-full z-10" />

                  <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all h-full flex flex-col">
                    <div className={`${step.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                      <Icon className={`w-8 h-8 ${step.color}`} />
                    </div>
                    <div className="text-sm font-bold text-gray-400 mb-2">{step.number}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 flex-grow">{step.description}</p>
                    {index < steps.length - 1 && (
                      <div className="hidden md:flex items-center justify-center mt-6">
                        <ArrowRight className="w-6 h-6 text-gray-300" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Product Demo Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Partnership Approach
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Discover how Truvant Partners creates value through strategic alliances and proven methodologies.
              </p>
              <ul className="space-y-3 mb-6">
                {['Strategic partner matching', 'Customized growth plans', 'Data-driven insights', 'Ongoing partnership management'].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                View Case Studies
              </motion.button>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium">Product Demo Video</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


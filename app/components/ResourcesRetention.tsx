'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Video, CheckSquare, Download, ArrowRight } from 'lucide-react';

const resources = [
  {
    icon: BookOpen,
    title: 'Partnership Insights',
    description: 'Latest articles on strategic partnerships, business growth, and SMB success strategies',
    cta: 'Read Articles',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Video,
    title: 'Success Stories',
    description: 'Watch how our partnerships have transformed businesses and driven measurable results',
    cta: 'Watch Now',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: CheckSquare,
    title: 'Partnership Guide',
    description: 'Free guide: "Building Strategic Partnerships for Growth" - Essential strategies and best practices',
    cta: 'Download Free',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function ResourcesRetention() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Resources & Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed with automation and growth
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className={`${resource.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${resource.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-6">{resource.description}</p>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  {resource.cta}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Free Resource CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <Download className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h3 className="text-3xl font-bold mb-4">
            Get Your Free Partnership Strategy Guide
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discover the 10 essential strategies that successful SMBs use to build strategic partnerships and accelerate growth
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            Download Now - It's Free
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}


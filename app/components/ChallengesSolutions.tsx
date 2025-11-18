'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Clock, 
  Database, 
  TrendingDown, 
  Workflow, 
  BarChart3, 
  Plug 
} from 'lucide-react';

const challenges = [
  {
    icon: Clock,
    title: 'Limited Resources',
    description: 'SMBs struggle with resource constraints that limit growth potential',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    icon: Database,
    title: 'Lack of Strategic Partnerships',
    description: 'Missing key partnerships that could accelerate business development',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    icon: TrendingDown,
    title: 'Growth Plateaus',
    description: 'Stagnant growth due to limited market access and strategic guidance',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
];

const solutions = [
  {
    icon: Workflow,
    title: 'Strategic Partnerships',
    description: 'Connect with the right partners to expand your reach and accelerate growth',
    metrics: '2x market access',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Strategy',
    description: 'Leverage insights and analytics to make informed decisions and optimize performance',
    metrics: '3x faster decisions',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: Plug,
    title: 'Integrated Solutions',
    description: 'Seamless integration of services and technologies tailored to your business needs',
    metrics: 'Zero friction',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function ChallengesSolutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Challenges Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Top SMB Pain Points
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We understand the challenges that hold your business back
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-20">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <motion.div
                key={challenge.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className={`${challenge.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${challenge.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Solutions Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform challenges into competitive advantages
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.2 } }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-8 shadow-lg border-2 border-transparent hover:border-blue-200 transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-full" />
                <div className={`${solution.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6 relative z-10`}>
                  <Icon className={`w-8 h-8 ${solution.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{solution.title}</h3>
                <p className="text-gray-600 mb-4 relative z-10">{solution.description}</p>
                <div className={`inline-block px-4 py-2 rounded-lg ${solution.bgColor} relative z-10`}>
                  <span className={`text-sm font-semibold ${solution.color}`}>{solution.metrics}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { TrendingUp, Users, Clock, DollarSign, Target, Zap } from 'lucide-react';

interface MetricCardProps {
  icon: React.ElementType;
  label: string;
  value: number;
  suffix: string;
  industryAvg: number;
  color: string;
  bgColor: string;
  delay?: number;
  isInView: boolean;
}

function MetricCard({ 
  icon: Icon, 
  label, 
  value, 
  suffix, 
  industryAvg, 
  color, 
  bgColor, 
  delay = 0,
  isInView 
}: MetricCardProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        current = Math.min(increment * step, value);
        setAnimatedValue(current);
        if (step >= steps) {
          clearInterval(timer);
          setAnimatedValue(value);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const percentage = ((value - industryAvg) / industryAvg) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
    >
      <div className={`${bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-2">
        {animatedValue.toFixed(1)}{suffix}
      </div>
      <div className="text-gray-600 text-sm mb-3">{label}</div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-500">Industry Avg: {industryAvg}{suffix}</span>
        <span className={`font-semibold ${percentage > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {percentage > 0 ? '+' : ''}{percentage.toFixed(0)}%
        </span>
      </div>
      <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${(value / (value + industryAvg)) * 100}%` } : {}}
          transition={{ duration: 1.5, delay: delay + 0.3 }}
          className={`h-full ${color.replace('text-', 'bg-')}`}
        />
      </div>
    </motion.div>
  );
}

export default function LiveMetrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const metrics = [
    {
      icon: Users,
      label: 'Partnership Success Rate',
      value: 87.5,
      suffix: '%',
      industryAvg: 62.3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Clock,
      label: 'Time to Partnership',
      value: 4.2,
      suffix: ' weeks',
      industryAvg: 8.5,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: DollarSign,
      label: 'Revenue Growth',
      value: 340,
      suffix: '%',
      industryAvg: 125,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Target,
      label: 'Client Satisfaction',
      value: 96.8,
      suffix: '%',
      industryAvg: 82.5,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <section id="metrics" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Partnership Performance Metrics
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how Truvant Partners delivers results above industry standards
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.label}
              {...metric}
              delay={index * 0.1}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Interactive Calculator CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 text-center"
        >
          <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Calculate Your Partnership Potential
          </h3>
          <p className="text-gray-600 mb-6">
            Discover how strategic partnerships could accelerate your business growth
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Schedule Assessment
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}


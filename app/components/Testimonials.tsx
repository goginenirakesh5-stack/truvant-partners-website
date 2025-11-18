'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  industry: string;
  image: string;
  quote: string;
  rating: number;
  metrics: {
    label: string;
    value: string;
  };
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CEO',
    company: 'TechFlow Solutions',
    industry: 'Technology',
    image: '👩‍💼',
    quote: 'Truvant Partners connected us with strategic alliances that transformed our market reach. We\'ve seen 250% revenue growth in just 8 months through their partnership network.',
    rating: 5,
    metrics: { label: 'Revenue Growth', value: '+250%' },
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'Operations Director',
    company: 'HealthCare Plus',
    industry: 'Healthcare',
    image: '👨‍⚕️',
    quote: 'The strategic partnerships Truvant facilitated opened new distribution channels we never had access to. Our operational efficiency improved by 35% while expanding our reach.',
    rating: 5,
    metrics: { label: 'Efficiency Gain', value: '+35%' },
  },
  {
    id: 3,
    name: 'Emily Johnson',
    role: 'Founder',
    company: 'ServicePro',
    industry: 'Professional Services',
    image: '👩‍💻',
    quote: 'As a growing SMB, we needed strategic guidance and the right partnerships. Truvant Partners delivered both, helping us scale faster than we ever imagined.',
    rating: 5,
    metrics: { label: 'Growth Rate', value: '3x faster' },
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'VP of Sales',
    company: 'B2B Connect',
    industry: 'B2B Services',
    image: '👨‍💼',
    quote: 'The partnership strategies from Truvant Partners revolutionized our business development. We\'ve formed 12 strategic alliances that increased our market presence by 180%.',
    rating: 5,
    metrics: { label: 'Market Presence', value: '+180%' },
  },
];

const caseStudies = [
  {
    title: 'TechFlow Solutions',
    industry: 'Technology',
    challenge: 'Limited market access and strategic partnerships',
    solution: 'Strategic partner matching and alliance development',
    results: [
      { metric: 'Time Saved', value: '30 hrs/week' },
      { metric: 'Error Reduction', value: '95%' },
      { metric: 'Team Productivity', value: '+200%' },
    ],
  },
  {
    title: 'HealthCare Plus',
    industry: 'Healthcare',
    challenge: 'Need for strategic partnerships in healthcare sector',
    solution: 'Facilitated partnerships with key healthcare providers and distributors',
    results: [
      { metric: 'Data Sync Time', value: 'From 24hrs to real-time' },
      { metric: 'Patient Satisfaction', value: '+40%' },
      { metric: 'Operational Efficiency', value: '+60%' },
    ],
  },
  {
    title: 'ServicePro',
    industry: 'Professional Services',
    challenge: 'Stagnant growth and limited strategic direction',
    solution: 'Strategic partnership development and growth consulting',
    results: [
      { metric: 'Revenue Growth', value: '+180%' },
      { metric: 'Client Retention', value: '+45%' },
      { metric: 'Decision Speed', value: '3x faster' },
    ],
  },
];

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentCaseStudy, setCurrentCaseStudy] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real results from real businesses
          </p>
        </motion.div>

        <div className="relative mb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-xl max-w-4xl mx-auto"
            >
              <Quote className="w-12 h-12 text-blue-600 mb-6" />
              <p className="text-xl md:text-2xl text-gray-800 mb-8 italic">
                "{testimonials[currentTestimonial].quote}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center text-3xl">
                    {testimonials[currentTestimonial].image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-600">{testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}</div>
                    <div className="flex gap-1 mt-2">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">{testimonials[currentTestimonial].metrics.value}</div>
                  <div className="text-sm text-gray-600">{testimonials[currentTestimonial].metrics.label}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div className="flex gap-2 items-center">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Industry-specific results and metrics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="text-sm font-semibold text-blue-600 mb-2">{study.industry}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{study.title}</h3>
              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-1">Challenge</div>
                <div className="text-gray-700">{study.challenge}</div>
              </div>
              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-1">Solution</div>
                <div className="text-gray-700">{study.solution}</div>
              </div>
              <div className="border-t pt-6">
                <div className="text-sm font-semibold text-gray-900 mb-3">Results</div>
                <div className="space-y-2">
                  {study.results.map((result, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-gray-600">{result.metric}</span>
                      <span className="font-bold text-green-600">{result.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


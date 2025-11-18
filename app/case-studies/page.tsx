'use client';

import StickyHeader from '../components/StickyHeader';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, DollarSign } from 'lucide-react';
import Link from 'next/link';

const caseStudies = [
  {
    id: 'techflow-solutions',
    title: 'TechFlow Solutions',
    industry: 'Technology',
    challenge: 'Limited market access and strategic partnerships',
    solution: 'Strategic partner matching and alliance development',
    results: [
      { metric: 'Partnerships Formed', value: '8 strategic alliances' },
      { metric: 'Revenue Growth', value: '+250%' },
      { metric: 'Market Expansion', value: '3 new regions' },
    ],
    description: 'TechFlow Solutions needed to expand their market reach and form strategic partnerships to accelerate growth.',
    image: '💻',
  },
  {
    id: 'healthcare-plus',
    title: 'HealthCare Plus',
    industry: 'Healthcare',
    challenge: 'Need for strategic partnerships in healthcare sector',
    solution: 'Facilitated partnerships with key healthcare providers and distributors',
    results: [
      { metric: 'New Partnerships', value: '12 healthcare providers' },
      { metric: 'Patient Reach', value: '+40%' },
      { metric: 'Operational Efficiency', value: '+60%' },
    ],
    description: 'HealthCare Plus required strategic partnerships to expand their patient base and improve service delivery.',
    image: '🏥',
  },
  {
    id: 'servicepro',
    title: 'ServicePro',
    industry: 'Professional Services',
    challenge: 'Stagnant growth and limited strategic direction',
    solution: 'Strategic partnership development and growth consulting',
    results: [
      { metric: 'Revenue Growth', value: '+180%' },
      { metric: 'Client Retention', value: '+45%' },
      { metric: 'Strategic Alliances', value: '15 partnerships' },
    ],
    description: 'ServicePro was experiencing growth plateaus and needed strategic guidance to scale their operations.',
    image: '💼',
  },
];

export default function CaseStudiesPage() {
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
              Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Stories</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Real results from real partnerships. See how we've helped businesses achieve remarkable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="text-5xl mb-4">{study.image}</div>
                <div className="text-sm font-semibold text-blue-600 mb-2">{study.industry}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{study.title}</h3>
                <p className="text-gray-600 mb-6">{study.description}</p>
                
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-2">Challenge</div>
                  <div className="text-sm text-gray-600 mb-4">{study.challenge}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-2">Solution</div>
                  <div className="text-sm text-gray-600">{study.solution}</div>
                </div>

                <div className="border-t pt-6 mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-3">Results</div>
                  <div className="space-y-2">
                    {study.results.map((result, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <span className="text-gray-600 text-sm">{result.metric}</span>
                        <span className="font-bold text-green-600">{result.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/case-studies/${study.id}`}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Read Full Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Impact by the Numbers</h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, number: '340%', label: 'Average ROI' },
              { icon: Users, number: '500+', label: 'Partnerships Formed' },
              { icon: DollarSign, number: '$50M+', label: 'Revenue Generated' },
              { icon: Users, number: '12,500+', label: 'Businesses Served' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center bg-white rounded-xl p-8 shadow-lg"
                >
                  <Icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss how we can help you achieve similar results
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


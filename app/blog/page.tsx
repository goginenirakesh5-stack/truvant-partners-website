'use client';

import StickyHeader from '../components/StickyHeader';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

const blogPosts = [
  {
    id: 'strategic-partnerships-guide',
    title: 'The Ultimate Guide to Building Strategic Partnerships',
    excerpt: 'Learn the essential strategies and best practices for forming successful strategic partnerships that drive business growth.',
    author: 'Sarah Johnson',
    date: '2024-01-15',
    category: 'Strategy',
    readTime: '8 min read',
    image: '📊',
  },
  {
    id: 'smb-growth-strategies',
    title: '5 Growth Strategies Every SMB Should Know',
    excerpt: 'Discover proven growth strategies that successful small and medium businesses use to scale efficiently and sustainably.',
    author: 'Michael Chen',
    date: '2024-01-10',
    category: 'Growth',
    readTime: '6 min read',
    image: '🚀',
  },
  {
    id: 'partnership-metrics',
    title: 'Measuring Partnership ROI: Key Metrics to Track',
    excerpt: 'Understand which metrics matter most when evaluating the success of your strategic partnerships and alliances.',
    author: 'Emily Rodriguez',
    date: '2024-01-05',
    category: 'Analytics',
    readTime: '7 min read',
    image: '📈',
  },
  {
    id: 'b2b-networking',
    title: 'Mastering B2B Networking: Building Lasting Connections',
    excerpt: 'Expert tips on building meaningful business relationships that lead to strategic partnerships and opportunities.',
    author: 'David Kim',
    date: '2023-12-28',
    category: 'Networking',
    readTime: '5 min read',
    image: '🤝',
  },
  {
    id: 'market-expansion',
    title: 'Market Expansion Through Strategic Alliances',
    excerpt: 'How to leverage strategic partnerships to enter new markets and expand your business reach effectively.',
    author: 'Sarah Johnson',
    date: '2023-12-20',
    category: 'Strategy',
    readTime: '9 min read',
    image: '🌍',
  },
  {
    id: 'partnership-management',
    title: 'Best Practices for Managing Strategic Partnerships',
    excerpt: 'Learn how to effectively manage and nurture your strategic partnerships for long-term success and mutual benefit.',
    author: 'Michael Chen',
    date: '2023-12-15',
    category: 'Management',
    readTime: '6 min read',
    image: '⚙️',
  },
];

const categories = ['All', 'Strategy', 'Growth', 'Analytics', 'Networking', 'Management'];

export default function BlogPage() {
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
            <div className="inline-block bg-blue-100 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-5 h-5 text-blue-600 inline mr-2" />
              <span className="text-blue-600 font-semibold">Partnership Insights</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Resources & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Insights</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Expert articles, guides, and insights on strategic partnerships and business growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full font-semibold">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Stay Updated with Latest Insights
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Subscribe to our newsletter for weekly articles on strategic partnerships and business growth
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


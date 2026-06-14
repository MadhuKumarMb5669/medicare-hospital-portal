import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockBlogPosts } from '../data';
import { Calendar, User, ArrowLeft } from 'lucide-react';

export function BlogPostView() {
  const { id } = useParams();
  const post = mockBlogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">The article you're looking for doesn't exist.</p>
        <Link to="/blog" className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16 flex-1 w-full">
      <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 font-medium">
        <ArrowLeft size={18} /> Back to all articles
      </Link>
      
      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <div className="aspect-[21/9] w-full overflow-hidden relative">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400 mb-6">
            <span className="flex items-center gap-2">
              <Calendar size={16} />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <User size={16} />
              {post.author}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight mb-8 font-display">
            {post.title}
          </h1>
          
          <div className="prose prose-blue prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
            <p className="lead text-xl text-gray-600 dark:text-gray-400 font-medium mb-8">
              {post.excerpt}
            </p>
            {/* Using mock content representation since data.ts content is just "Full content here..." */}
            <div className="space-y-6">
              <p>
                Maintaining good health involves a combination of preventative care, lifestyle choices, and understanding your body's signals. As medical professionals, we often see patients who could significantly improve their well-being simply by incorporating small, manageable changes into their daily routines.
              </p>
              <h3 className="text-2xl font-bold mt-8 mb-4 text-gray-900 dark:text-white">Understanding the Basics</h3>
              <p>
                The foundations of good health rarely change. It's about balancing your diet, ensuring adequate physical activity, and prioritizing rest. While modern medicine offers incredible treatments, prevention remains the most effective approach to long-term wellness.
              </p>
              <p>
                Regular check-ups allow us to track your health markers over time, establishing what is normal for you individually. This baseline becomes crucial when diagnosing issues early, before they escalate into more significant concerns.
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border-l-4 border-blue-600 my-8">
                <p className="font-medium text-blue-900 dark:text-blue-100 m-0">
                  "Prevention is not just about avoiding disease; it's about optimizing your physical and mental resilience." — {post.author}
                </p>
              </div>
              <p>
                We encourage you to take an active role in your healthcare journey. Ask questions during your appointments, utilize our patient portal to review your records, and don't hesitate to reach out to your care team when you observe persistent changes in your health.
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

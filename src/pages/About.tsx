import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 flex-1">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About Medicare Hospital</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Providing world-class healthcare since 1995.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <motion.img 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
          alt="Hospital hallway"
          className="rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800"
        />
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-semibold">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Our mission is to improve the health and well-being of the communities we serve by providing the highest quality healthcare in a compassionate, accessible, and affordable manner.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Medicare Hospital has been recognized nationally for excellence in Cardiology, Neurology, and Pediatrics. We believe in continuous innovation and investing in the best medical talent.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { stat: '100+', label: 'Specialist Doctors' },
          { stat: '25+', label: 'Years of Experience' },
          { stat: '500+', label: 'Hospital Beds' },
          { stat: '50k+', label: 'Patients Yearly' }
        ].map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800"
          >
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{item.stat}</div>
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">{item.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

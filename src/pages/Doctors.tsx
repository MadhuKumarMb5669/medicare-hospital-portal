import React from 'react';
import { motion } from 'framer-motion';
import { mockDoctors } from '../data';
import { Link } from 'react-router-dom';

export function Doctors() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 flex-1 w-full">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Meet Our Doctors</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Our team of dedicated specialists are here to provide the highest standard of care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mockDoctors.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col"
          >
            <div className="aspect-square w-full bg-gray-100 dark:bg-gray-800 relative">
              <img src={doc.image} alt={doc.name} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">{doc.specialty}</span>
              <h3 className="text-xl font-bold mb-2">{doc.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-1">{doc.bio}</p>
              
              <Link 
                to={`/book?doctor=${doc.id}`}
                className="w-full text-center py-2 bg-blue-50 dark:bg-gray-800 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-gray-700 transition font-medium text-sm"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

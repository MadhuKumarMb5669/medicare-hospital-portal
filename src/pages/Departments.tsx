import React from 'react';
import { motion } from 'framer-motion';
import { mockDepartments } from '../data';
import { ArrowRight, Heart, Brain, Baby, Bone, Ambulance, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart size={32} />,
  Brain: <Brain size={32} />,
  Baby: <Baby size={32} />,
  Bone: <Bone size={32} />,
  Ambulance: <Ambulance size={32} />,
  Activity: <Activity size={32} />
};

export function Departments() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 flex-1 w-full">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Our Departments</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
          Comprehensive specialized care across multiple disciplines, equipped with cutting-edge technology and staffed by expert medical professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockDepartments.map((dept, i) => (
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group block p-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 hover:shadow-xl transition-all"
          >
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              {iconMap[dept.icon] || <Activity size={32} />}
            </div>
            <h3 className="text-2xl font-semibold mb-3">{dept.name}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{dept.description}</p>
            <Link to="/doctors" className="inline-flex items-center text-blue-600 font-medium group-hover:gap-2 transition-all">
              View Specialists <ArrowRight size={16} className="ml-1" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

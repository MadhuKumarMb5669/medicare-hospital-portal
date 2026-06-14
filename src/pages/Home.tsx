import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Calendar, FileText, HeartPulse, Shield, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import doctorImg from '../assets/images/doctor_home_page_1779520195007.png';

export function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden border-b border-gray-100 dark:border-gray-800">
        
        {/* Subtle blur blobs for visual interest */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-50 dark:bg-blue-900/10 blur-3xl opacity-60"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 text-center md:text-left pt-10 md:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-blue-100 dark:border-gray-700 shadow-sm mb-6">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wide">Award-Winning Healthcare</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-6 font-display">
              Exceptional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">care</span>, <br />close to home.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed">
              Experience world-class medical expertise combined with a compassionate approach, ensuring you get the absolute best treatment precisely when you need it most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/book" className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
                <Calendar size={20} /> Book Appointment
              </Link>
              <Link to="/portal" className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 rounded-full font-bold hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all flex items-center justify-center gap-2">
                <Shield size={20} className="text-blue-600" /> Patient Portal
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="flex-1 hidden md:flex justify-end relative"
          >
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 z-10">
              <img 
                src={doctorImg} 
                alt="Professional doctor in clinic" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                    <Activity size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">10k+ Patients Recovered</p>
                    <p className="text-xs text-gray-500 font-medium tracking-wide">In the last 12 months</p>
                  </div>
                </div>
              </div>
            </div>
            
          </motion.div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-4">Dedicated to your well-being</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">We provide a comprehensive range of health services tailored to you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Top Specialists', desc: 'Consult with our globally recognized medical professionals across 20+ departments.', icon: <Activity className="w-8 h-8 text-blue-600" />, link: '/doctors', bg: 'bg-blue-50 dark:bg-blue-900/20' },
              { title: 'Modern Facilities', desc: 'Experience healthcare equipped with the latest diagnostic technology and smart rooms.', icon: <HeartPulse className="w-8 h-8 text-rose-600" />, link: '/departments', bg: 'bg-rose-50 dark:bg-rose-900/20' },
              { title: 'Digital Health', desc: 'Securely view your lab results, summaries, and order prescriptions completely online.', icon: <FileText className="w-8 h-8 text-teal-600" />, link: '/portal', bg: 'bg-teal-50 dark:bg-teal-900/20' },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group p-8 rounded-[2rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/20 dark:shadow-none hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start relative overflow-hidden"
              >
                <div className={`mb-6 p-4 rounded-2xl ${feature.bg} transition-transform group-hover:scale-110 duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 font-display">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 flex-1 leading-relaxed">{feature.desc}</p>
                <Link to={feature.link} className="flex items-center gap-2 text-gray-900 dark:text-white font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors mt-auto">
                  Learn more <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                
                {/* Subtle corner accent */}
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none transform translate-x-4 -translate-y-4 scale-150">
                  {feature.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

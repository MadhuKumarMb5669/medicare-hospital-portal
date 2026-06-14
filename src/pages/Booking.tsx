import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { mockDoctors, mockDepartments } from '../data';
import { useAppContext } from '../context/AppContext';
import { CheckCircle } from 'lucide-react';
import { AuthForm } from '../components/AuthForm';

export function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addAppointment, isLoggedIn } = useAppContext();
  
  const preselectedDoctor = searchParams.get('doctor');
  
  const [formData, setFormData] = useState({
    patientName: '',
    departmentId: '',
    doctorId: preselectedDoctor || '',
    date: '',
    time: ''
  });
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-[60vh]">
        <AuthForm />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await addAppointment({
        ...formData,
        status: 'pending'
      });
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/portal');
      }, 3000);
    } catch (err: any) {
      console.error('Error booking appointment:', err);
      const errorMessage = typeof err === 'object' && err !== null && 'message' in err 
        ? (err.message as string) 
        : 'Failed to book appointment. Please try again.';
        
      if (errorMessage === 'This appointment slot is already booked. Please select another time.') {
        setError(errorMessage);
      } else {
        setError('Booking failed: ' + errorMessage);
      }
      setIsSubmitting(false);
    }
  };


  const filteredDoctors = formData.departmentId 
    ? mockDoctors.filter(d => 
        mockDepartments.find(dept => dept.id === formData.departmentId)?.name === d.specialty
      )
    : mockDoctors;

  if (isSuccess) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-6">
          <CheckCircle size={64} className="text-green-500" />
        </motion.div>
        <h2 className="text-3xl font-bold mb-4">Appointment Confirmed!</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          Thank you, {formData.patientName}. Your appointment has been scheduled successfully. You are being redirected to your Patient Portal.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 flex-1 w-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 md:p-12">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Book an Appointment</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Schedule your visit with our specialists.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-medium border border-red-100 dark:border-red-900/30 flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full p-3 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="John Doe"
              value={formData.patientName}
              onChange={e => setFormData({...formData, patientName: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Department</label>
              <select 
                className="w-full p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.departmentId}
                onChange={e => setFormData({...formData, departmentId: e.target.value, doctorId: ''})}
              >
                <option value="">Any Department</option>
                {mockDepartments.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Doctor</label>
              <select 
                required
                className="w-full p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.doctorId}
                onChange={e => setFormData({...formData, doctorId: e.target.value})}
              >
                <option value="">Select a Doctor</option>
                {filteredDoctors.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Date</label>
              <input 
                required
                type="date" 
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Preferred Time</label>
              <select 
                required
                className="w-full p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.time}
                onChange={e => setFormData({...formData, time: e.target.value})}
              >
                <option value="">Select Time</option>
                <option value="09:00">09:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">02:00 PM</option>
                <option value="15:00">03:00 PM</option>
                <option value="16:00">04:00 PM</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Checking Availability...
                </>
              ) : 'Confirm Appointment'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Bell, Activity, Clock, LogOut, CheckCircle, Star, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { mockDoctors } from '../data';
import { FeedbackForm } from '../components/FeedbackForm';
import { AuthForm } from '../components/AuthForm';

export function PatientPortal() {
  const { 
    isLoggedIn, user, isAdmin, logout, 
    appointments, submitFeedback,
    medicalRecords, testResults, respondToInquiry, updateAppointmentStatus
  } = useAppContext();
  
  const [activeTab, setActiveTab] = useState<'overview'>('overview');
  const [feedbackAppId, setFeedbackAppId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  if (!isLoggedIn) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl m-4 border border-gray-100 dark:border-gray-800">
        <AuthForm />
      </div>
    );
  }

  const myAppointments = isAdmin ? appointments.filter(a => a.userId === user?.uid) : appointments;
  
  const upcomingAppointments = myAppointments.filter(a => a.status === 'upcoming' || a.status === 'pending' || a.status === 'approved');
  const pastAppointments = myAppointments.filter(a => a.status === 'completed' || a.status === 'cancelled');
  const rejectedAppointments = myAppointments.filter(a => a.status === 'rejected');

  const pendingAppointmentsAdmin = appointments.filter(a => a.status === 'pending');
  const upcomingAppointmentsAdmin = appointments.filter(a => a.status === 'upcoming' || a.status === 'pending' || a.status === 'approved');


  const handleFeedbackSubmit = (rating: number, comment: string) => {
    if (feedbackAppId) {
      submitFeedback(feedbackAppId, rating, comment);
      setFeedbackAppId(null);
    }
  };

  const handleReplySubmit = async (inquiryId: number, patientId: string) => {
    if (!replyText.trim()) return;
    await respondToInquiry(inquiryId, patientId, replyText);
    setReplyingTo(null);
    setReplyText('');
  };

  const handleAction = async (appId: string, status: 'approved' | 'cancelled' | 'rejected') => {
    try {
      setActionError(null);
      await updateAppointmentStatus(appId, status);
    } catch (err: any) {
      setActionError(err.message || 'Failed to update status');
    }
  };

  const selectedFeedbackApp = appointments.find(a => a.id === feedbackAppId);
  const feedbackDocName = selectedFeedbackApp ? mockDoctors.find(d => d.id === selectedFeedbackApp.doctorId)?.name : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex-1 w-full flex flex-col lg:flex-row gap-10">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-72 flex shrink-0 flex-col gap-4">
        <div className="p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-[2rem] mb-2 shadow-xl shadow-blue-900/20">
          <p className="text-sm font-medium text-blue-100 mb-1 opacity-90">Welcome back,</p>
          <h2 className="text-2xl font-bold break-all font-display leading-tight">{user?.email || 'Patient'}</h2>
        </div>
        
        <nav className="flex flex-col gap-2">
          {isAdmin ? (
            <>
              <button
                onClick={() => setActiveTab('admin-dashboard' as any)}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-all ${
                  activeTab === 'admin-dashboard' || activeTab === 'overview'
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <span className={activeTab === 'admin-dashboard' || activeTab === 'overview' ? 'opacity-100' : 'opacity-70'}><Activity className="w-5 h-5" /></span> 
                Admin Dashboard
              </button>
              <button
                onClick={() => setActiveTab('patient-overview' as any)}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-all ${
                  activeTab === 'patient-overview'
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <span className={activeTab === 'patient-overview' ? 'opacity-100' : 'opacity-70'}><Star className="w-5 h-5" /></span> 
                Patient Overview
              </button>
            </>
          ) : (
            <button
              onClick={() => setActiveTab('overview' as any)}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-bold transition-all ${
                activeTab === 'overview'
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <span className={activeTab === 'overview' ? 'opacity-100' : 'opacity-70'}><Activity className="w-5 h-5" /></span> 
              Overview
            </button>
          )}

          <button
            onClick={logout}
            className="flex items-center gap-3 px-5 py-4 mt-6 text-red-600 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition"
          >
            <LogOut className="w-5 h-5 opacity-70" /> Sign Out
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        {((!isAdmin && activeTab === 'overview') || activeTab === 'patient-overview') && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
            
            {/* Rejected Appointments Notifications */}
            {rejectedAppointments.length > 0 && (
              <div className="space-y-4">
                {rejectedAppointments.map(app => (
                  <div key={app.id} className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 p-5 rounded-2xl flex items-start gap-4">
                    <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-full text-red-600 dark:text-red-400 shrink-0 mt-1">
                      <Bell size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="px-3 py-1 bg-red-800 text-white dark:bg-red-900 text-[10px] font-bold uppercase tracking-wider rounded-lg">
                          Rejected
                        </span>
                        <h4 className="font-bold text-red-900 dark:text-red-200">Appointment Request Update</h4>
                      </div>
                      <p className="text-sm text-red-800 dark:text-red-300">
                        {app.rejectionReason || 'Your appointment request has been rejected because the selected time slot has already been assigned to another patient.'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Upcoming Appointments */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-lg shadow-gray-200/20 dark:shadow-none">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 font-display">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                  <Clock size={24} />
                </div>
                Upcoming Appointments
              </h3>
              {upcomingAppointments.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                  <Calendar className="w-12 h-12 text-gray-400 mb-4" />
                  <p className="text-gray-500 font-medium">No upcoming appointments scheduled.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map(app => {
                    const doc = mockDoctors.find(d => d.id === app.doctorId);
                    const appDate = new Date(app.date);
                    return (
                      <div key={app.id} className="group flex sm:items-center gap-6 flex-col sm:flex-row p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 hover:bg-white dark:hover:bg-gray-800 dark:bg-gray-800/50 transition-all hover:shadow-md">
                        <div className="bg-blue-600 text-white p-4 rounded-2xl text-center min-w-[90px] shadow-sm transform group-hover:scale-105 transition-transform">
                          <div className="text-xs font-bold uppercase tracking-wider opacity-90">{isNaN(appDate.getTime()) ? '' : format(appDate, 'MMM')}</div>
                          <div className="text-3xl font-black mt-1">{isNaN(appDate.getTime()) ? '' : format(appDate, 'dd')}</div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-xl mb-1 text-gray-900 dark:text-white">{doc?.name || 'Doctor'}</h4>
                          <p className="font-medium text-gray-600 dark:text-gray-400">{isNaN(appDate.getTime()) ? app.date : format(appDate, 'EEEE, MMMM do, yyyy')} • {app.time}</p>
                          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-2">Department of {doc?.specialty || 'General'}</p>
                        </div>
                        <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider self-start sm:self-center ${
                          app.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {app.status === 'pending' ? 'Pending Approval' : 'Approved'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Past Appointments */}
            {pastAppointments.length > 0 && (
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
                <h3 className="text-2xl font-bold mb-8 font-display text-gray-900 dark:text-white">Past Appointments</h3>
                <div className="space-y-4">
                  {pastAppointments.map(app => {
                    const doc = mockDoctors.find(d => d.id === app.doctorId);
                    const appDate = new Date(app.date.replace(/-/g, '/')); // simple cross-browser compatible fix if needed
                    return (
                      <div key={app.id} className="flex sm:items-center gap-6 flex-col sm:flex-row p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800/80 transition-colors">
                        <div className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 p-4 rounded-2xl text-center min-w-[90px]">
                          <div className="text-xs font-bold uppercase tracking-wider">{!isNaN(appDate.getTime()) ? format(appDate, 'MMM') : ''}</div>
                          <div className="text-3xl font-black mt-1">{!isNaN(appDate.getTime()) ? format(appDate, 'dd') : ''}</div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-1 text-gray-800 dark:text-gray-200">{doc?.name || 'Doctor'}</h4>
                          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{!isNaN(appDate.getTime()) ? format(appDate, 'EEEE, MMMM do, yyyy') : app.date} at {app.time}</p>
                        </div>
                        <div className="self-start sm:self-center">
                          {app.feedback ? (
                            <div className="flex items-center gap-1.5 text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2.5 rounded-xl text-sm font-bold border border-yellow-100 dark:border-yellow-900/30 shadow-sm">
                              <Star className="fill-yellow-500 text-yellow-500" size={16} /> 
                              {app.feedback.rating} / 5
                            </div>
                          ) : (
                            <button
                              onClick={() => setFeedbackAppId(app.id)}
                              className="px-5 py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 hover:bg-gray-50 text-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 transition rounded-xl text-sm font-bold shadow-sm"
                            >
                              Leave Feedback
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </motion.div>
        )}

        {isAdmin && (activeTab === 'overview' || activeTab === 'admin-dashboard') && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-lg shadow-gray-200/20 dark:shadow-none">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 font-display">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
                  <Bell size={24} />
                </div>
                Pending Approvals
              </h3>
              {actionError && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
                  {actionError}
                </div>
              )}
              <div className="space-y-4">
                {pendingAppointmentsAdmin.length === 0 ? (
                  <div className="py-12 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                    <CheckCircle className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-500 font-medium">All caught up! No pending appointments.</p>
                  </div>
                ) : (
                  pendingAppointmentsAdmin.map(app => {
                    const doc = mockDoctors.find(d => d.id === app.doctorId);
                    const appDate = new Date(app.date);
                    return (
                      <div key={app.id} className="p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-900/10 flex flex-col gap-4 hover:shadow-md transition">
                        <div className="flex flex-col sm:flex-row justify-between gap-6 sm:items-center">
                          <div>
                            <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-1">{app.patientName}</h4>
                            <p className="font-medium text-gray-600 dark:text-gray-400">
                              {isNaN(appDate.getTime()) ? app.date : format(appDate, 'EEEE, MMMM do, yyyy')} at <span className="font-bold">{app.time}</span>
                            </p>
                            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-2 flex items-center gap-2">
                              <Activity size={16} /> Requested Doctor: {doc?.name || 'General Practitioner'}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-3">
                            <button 
                              onClick={() => handleAction(app.id, 'approved')}
                              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm transition shadow-sm shadow-green-600/20"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => handleAction(app.id, 'cancelled')}
                              className="px-6 py-3 border-2 border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20 font-bold rounded-xl text-sm transition"
                            >
                              Deny
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2rem] p-8 shadow-sm">
               <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 font-display">
                <div className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400">
                  <Clock size={24} />
                </div>
                All Scheduled
              </h3>
               <div className="space-y-4">
                 {upcomingAppointmentsAdmin.length === 0 ? (
                    <p className="text-gray-500 py-4 text-center font-medium">No appointments currently scheduled.</p>
                 ) : (
                    upcomingAppointmentsAdmin.filter(a => a.status === 'approved' || a.status === 'upcoming').map(app => {
                      const doc = mockDoctors.find(d => d.id === app.doctorId);
                      const appDate = new Date(app.date);
                      return (
                        <div key={app.id} className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 flex flex-col sm:flex-row justify-between gap-4 sm:items-center">
                          <div>
                            <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100">{app.patientName}</h4>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">
                              {isNaN(appDate.getTime()) ? app.date : format(appDate, 'MMM do, yyyy')} • {app.time}
                            </p>
                            <p className="text-xs font-bold text-gray-500 dark:text-gray-500 mt-2 uppercase tracking-wide">Physician: {doc?.name}</p>
                          </div>
                          <span className="px-4 py-2 bg-green-100/50 text-green-700 dark:bg-green-900/20 dark:text-green-400 text-xs font-bold uppercase tracking-wider rounded-xl self-start sm:self-center">
                            Approved
                          </span>
                        </div>
                      )
                    })
                 )}
               </div>
            </div>
          </motion.div>
        )}

      </div>
      
      <FeedbackForm 
        isOpen={!!feedbackAppId} 
        onClose={() => setFeedbackAppId(null)} 
        onSubmit={handleFeedbackSubmit}
        doctorName={feedbackDocName}
        date={selectedFeedbackApp?.date}
      />
    </div>
  );
}


import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Appointment, AppointmentStatus } from '../types';
import { cancelAppointment, getQueueStatus, getDepartmentDuration } from '../services/mockBackend';

const AppointmentConfirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appointment = (location.state as any)?.appointment as Appointment;
  const [waitingTime, setWaitingTime] = useState<number>(0);

  // If accessed directly without state, go home
  useEffect(() => {
    if (!appointment) navigate('/');
    
    // Calculate initial wait time
    const status = getQueueStatus(appointment.department);
    const durationPerPerson = getDepartmentDuration(appointment.department);
    
    // Logic: (People waiting) * Duration
    // status.waitingCount includes the user if they were just added to backend.
    
    setWaitingTime(status.waitingCount * durationPerPerson);
  }, [appointment, navigate]);

  const handleCancel = async () => {
    if (window.confirm("Are you sure you want to cancel?")) {
      await cancelAppointment(appointment.id);
      navigate('/');
    }
  };

  if (!appointment) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center pt-10">
      
      {/* Success Icon */}
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">Booking Confirmed!</h2>
      <p className="text-gray-500 mb-8 text-center">Your token has been generated successfully.</p>

      {/* Ticket Card */}
      <div className="bg-white w-full rounded-2xl shadow-xl overflow-hidden mb-8 border border-gray-100">
        <div className="bg-teal-600 p-4 text-white text-center">
          <p className="text-xs uppercase tracking-wider opacity-80">Token Number</p>
          <p className="text-4xl font-bold tracking-widest mt-1">{appointment.tokenNumber}</p>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-500 text-sm">Doctor / Resource</span>
            <span className="font-semibold text-gray-800 text-right">{appointment.doctorName}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-500 text-sm">Department</span>
            <span className="font-semibold text-gray-800 text-right">{appointment.department}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-3">
            <span className="text-gray-500 text-sm">Date & Time</span>
            <span className="font-semibold text-gray-800 text-right">{appointment.date} @ {appointment.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm font-medium">Estimated Wait</span>
            <span className="font-bold text-orange-500 text-right text-lg">~{waitingTime} Mins</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-3">
        <button 
          onClick={() => navigate('/live-queue')}
          className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold hover:bg-teal-700 transition shadow-md"
        >
          Track Live Queue
        </button>
        
        <button 
          onClick={handleCancel}
          className="w-full bg-white text-red-500 border border-red-100 py-3 rounded-xl font-medium hover:bg-red-50 transition"
        >
          Cancel Appointment
        </button>
      </div>

    </div>
  );
};

export default AppointmentConfirmation;

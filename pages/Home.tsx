
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMyLatestAppointment, getQueueStatus, getCurrentUser } from '../services/mockBackend';
import { Appointment, AppointmentStatus, Department } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [activeAppt, setActiveAppt] = useState<Appointment | undefined>(undefined);
  const [nowServing, setNowServing] = useState<string>('---');
  const [hospitalName, setHospitalName] = useState('Select Hospital');
  const [userName, setUserName] = useState('Patient');

  useEffect(() => {
    // 1. Check Login
    const user = getCurrentUser();
    if (!user) {
        navigate('/');
        return;
    }
    setUserName(user.name);

    // 2. Check Hospital Selection
    const storedHospital = localStorage.getItem('hb_selected_hospital');
    if (!storedHospital) {
        navigate('/hospitals');
        return;
    }
    setHospitalName(storedHospital);

    const appt = getMyLatestAppointment();
    // Only show active card if appt is waiting or serving
    if (appt && (appt.status === AppointmentStatus.WAITING || appt.status === AppointmentStatus.SERVING)) {
      setActiveAppt(appt);
      const status = getQueueStatus(appt.department);
      setNowServing(status.nowServing);
    }
  }, [navigate]);

  const departments = [
    { name: 'Emergency', id: Department.EMERGENCY, icon: '🚨', bg: 'bg-red-50 border-red-100' },
    { name: 'General', id: Department.GENERAL, icon: '🩺', bg: 'bg-white border-gray-100' },
    { name: 'Lab', id: Department.LAB, icon: '🧪', bg: 'bg-purple-50 border-purple-100' },
    { name: 'Pharmacy', id: Department.PHARMACY, icon: '💊', bg: 'bg-green-50 border-green-100' },
    { name: 'Dentist', id: Department.DENTIST, icon: '🦷', bg: 'bg-white border-gray-100' },
    { name: 'Eye', id: Department.EYE, icon: '👁️', bg: 'bg-white border-gray-100' },
  ];

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
          HB
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">HealthBook Token</h1>
          <Link to="/hospitals" className="text-xs text-teal-600 font-medium hover:underline block">📍 {hospitalName} (Change)</Link>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-light text-gray-800">Hello, <span className="font-semibold">{userName}</span></h2>
      </div>

      {/* Live Status Card */}
      {activeAppt ? (
        <div className="bg-gradient-to-r from-teal-500 to-teal-700 rounded-2xl p-5 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-teal-100 text-sm font-medium">Your Token</p>
                <h3 className="text-4xl font-bold">{activeAppt.tokenNumber}</h3>
              </div>
              <div className="text-right">
                <p className="text-teal-100 text-sm font-medium">Now Serving</p>
                <h3 className="text-3xl font-bold opacity-90">{nowServing}</h3>
              </div>
            </div>
            
            <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-sm mb-1">
                <span>🏥</span>
                <span className="truncate font-medium">{activeAppt.hospitalName}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span>👨‍⚕️</span>
                <span className="truncate">{activeAppt.doctorName}</span>
              </div>
            </div>

            <Link to="/live-queue" className="mt-4 block w-full bg-white text-teal-700 text-center py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition">
              Track Live Status
            </Link>
          </div>
          {/* Decorative Circles */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-900 opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
      ) : (
        <div className="bg-white border-l-4 border-teal-500 rounded-xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold text-gray-800">No Active Queue</h3>
          <p className="text-gray-500 text-sm mt-1">Book a token to see live status.</p>
          <Link to="/book" className="mt-4 inline-block px-5 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium">
            Join a Queue
          </Link>
        </div>
      )}

      {/* Departments */}
      <h3 className="font-bold text-gray-800 mb-4 text-lg">Services</h3>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {departments.map((dept) => (
          <Link 
            to="/book" 
            state={{ dept: dept.id }} 
            key={dept.name} 
            className={`${dept.bg} p-4 rounded-xl shadow-sm border flex flex-col items-center justify-center hover:shadow-md transition relative overflow-hidden`}
          >
            <span className="text-3xl mb-2 z-10">{dept.icon}</span>
            <span className="font-medium text-gray-700 z-10">{dept.name}</span>
          </Link>
        ))}
      </div>

      {/* Quick Action Banner */}
      <div className="bg-blue-50 rounded-xl p-4 flex items-center justify-between border border-blue-100">
        <div>
          <p className="font-bold text-blue-900">Hospital Map</p>
          <p className="text-xs text-blue-700">Find labs & pharmacy</p>
        </div>
        <Link to="/map" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow hover:bg-blue-700 transition">
          VIEW
        </Link>
      </div>
    </div>
  );
};

export default Home;

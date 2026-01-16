
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HOSPITALS, getCurrentUser } from '../services/mockBackend';

const HospitalSelection: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if logged in
    const user = getCurrentUser();
    if (!user) {
        navigate('/');
        return;
    }
    // Clear selection on mount so user MUST select
    localStorage.removeItem('hb_selected_hospital');
  }, [navigate]);

  const handleSelect = (hospital: string) => {
    // Save selection to local storage
    localStorage.setItem('hb_selected_hospital', hospital);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-teal-600 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-800 opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl transform rotate-3">
          <span className="text-5xl">🏥</span>
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">HealthBook Token</h1>
        <p className="text-teal-100 mb-10 text-sm opacity-90">Select your healthcare provider</p>

        <div className="w-full space-y-4">
          {HOSPITALS.map((hospital, idx) => (
            <button
              key={hospital}
              onClick={() => handleSelect(hospital)}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="w-full bg-white p-5 rounded-2xl shadow-xl flex items-center justify-between hover:bg-gray-50 transition-all transform hover:-translate-y-1 active:scale-95 animate-fadeIn"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    idx % 2 === 0 ? 'bg-blue-50 text-blue-600' : 'bg-teal-50 text-teal-600'
                }`}>
                  {hospital.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-800 text-sm">{hospital}</p>
                  <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Open 24/7</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                →
              </div>
            </button>
          ))}
        </div>

        <p className="mt-12 text-[10px] text-teal-200 opacity-60">
          Secure Queue Management System v1.2
        </p>
      </div>
    </div>
  );
};

export default HospitalSelection;


import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllMyAppointments, getCurrentUser, logoutUser, User } from '../services/mockBackend';
import { Appointment } from '../types';

const Account: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<Appointment[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [queueAlerts, setQueueAlerts] = useState(true);
  const [delayNotifs, setDelayNotifs] = useState(true);
  
  // Security Modal State
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Get current user
    const u = getCurrentUser();
    if (!u) {
        navigate('/');
        return;
    }
    setUser(u);

    // Get all appointments
    const all = getAllMyAppointments();
    setHistory(all);
  }, [navigate]);

  const handleLogout = () => {
    if(window.confirm("Are you sure you want to log out?")) {
        logoutUser();
        navigate('/');
    }
  };

  const handleStaffAccess = () => {
    if (accessCode === 'SNEHA') {
        setShowLoginModal(false);
        navigate('/reception');
    } else {
        setErrorMsg('Invalid Access Code');
        setAccessCode('');
    }
  };

  if (!user) return null;

  return (
    <div className="p-5 pb-24 bg-gray-50 min-h-screen relative">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Account</h2>

      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6 flex items-center space-x-4 border border-gray-100">
        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center text-3xl font-bold text-teal-600">
            {user.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
          <p className="text-gray-500 text-sm">ID: <span className="font-mono">{user.id}</span></p>
        </div>
      </div>

      {/* Medical ID Section */}
      <div className="mb-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Medical ID</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 grid grid-cols-2 gap-4">
            <div className="text-center p-2 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-400 uppercase mb-1">Blood Group</p>
                <p className="text-xl font-bold text-gray-800">{user.bloodGroup || 'N/A'}</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-400 uppercase mb-1">Age</p>
                <p className="text-xl font-bold text-gray-800">{user.age || '--'} Yrs</p>
            </div>
            <div className="col-span-2 flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100">
                <span className="text-sm text-red-800 font-medium">Emergency Contact</span>
                <a href="tel:+19876543210" className="text-sm font-bold text-red-600 hover:underline">+1 987 654 3210</a>
            </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="mb-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Notification Preferences</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            <div className="p-4 flex justify-between items-center">
                <span className="text-gray-700 font-medium text-sm">Queue Alerts</span>
                <button 
                    onClick={() => setQueueAlerts(!queueAlerts)}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${queueAlerts ? 'bg-teal-500' : 'bg-gray-300'}`}
                >
                    <span className={`block absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${queueAlerts ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
            </div>
            <div className="p-4 flex justify-between items-center">
                <span className="text-gray-700 font-medium text-sm">Delay Updates</span>
                <button 
                    onClick={() => setDelayNotifs(!delayNotifs)}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${delayNotifs ? 'bg-teal-500' : 'bg-gray-300'}`}
                >
                    <span className={`block absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${delayNotifs ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
            </div>
        </div>
      </div>

      {/* Appointment History */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">Appointment History</h3>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {history.length === 0 ? (
                 <div className="p-6 text-center text-gray-400 text-sm">No appointment history.</div>
            ) : (
                history.map((appt, idx) => (
                    <div key={appt.id} className={`p-4 flex justify-between items-center ${idx !== history.length - 1 ? 'border-b border-gray-50' : ''}`}>
                        <div>
                            <p className="font-bold text-gray-800 text-sm">{appt.doctorName}</p>
                            <p className="text-xs text-gray-500">{appt.date}</p>
                        </div>
                        <span className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wide font-bold ${
                            appt.status === 'CANCELLED' ? 'bg-red-50 text-red-500' : 
                            appt.status === 'COMPLETED' ? 'bg-gray-100 text-gray-500' : 
                            'bg-green-50 text-green-600'
                         }`}>
                            {appt.status}
                        </span>
                    </div>
                ))
            )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="space-y-4">
        {/* Switch to Staff Mode Button */}
        <button 
           onClick={() => setShowLoginModal(true)}
           className="block w-full bg-blue-50 border border-blue-200 p-4 rounded-xl text-left font-bold text-blue-800 shadow-sm flex justify-between items-center hover:bg-blue-100 transition"
        >
           <span className="flex items-center space-x-2"><span>👨‍💼</span> <span>Switch to Staff Mode</span></span>
           <span>→</span>
        </button>

        <button 
            onClick={handleLogout}
            className="w-full bg-white border border-red-100 text-red-500 p-4 rounded-xl font-bold shadow-sm hover:bg-red-50 transition flex items-center justify-center space-x-2"
        >
            <span>🚪</span>
            <span>Log Out</span>
        </button>
      </div>

      {/* Access Code Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-2xl transform transition-all scale-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Staff Access</h3>
                    <button onClick={() => setShowLoginModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                
                <p className="text-sm text-gray-500 mb-4">Enter security code to access reception console.</p>
                
                <input
                    type="password"
                    autoFocus
                    value={accessCode}
                    onChange={(e) => {
                        setAccessCode(e.target.value);
                        setErrorMsg('');
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleStaffAccess();
                    }}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-center text-xl tracking-widest uppercase"
                    placeholder="CODE"
                />
                
                {errorMsg && <p className="text-red-500 text-xs font-bold text-center mb-4 bg-red-50 p-2 rounded">{errorMsg}</p>}

                <button 
                    onClick={handleStaffAccess}
                    className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg mt-2 hover:bg-blue-700 transition"
                >
                    VERIFY & ENTER
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default Account;

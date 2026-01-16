
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyLatestAppointment, getQueueStatus, cancelAppointment, addNotification, getDepartmentDuration } from '../services/mockBackend';
import { Appointment, AppointmentStatus } from '../types';

const LiveQueue: React.FC = () => {
  const navigate = useNavigate();
  const [appt, setAppt] = useState<Appointment | null>(null);
  const [queueData, setQueueData] = useState({ nowServing: '---', waitingCount: 0, peopleAhead: 0, durationPerPerson: 15 });
  const [notifsEnabled, setNotifsEnabled] = useState(false);

  // Poll for updates every 3 seconds to simulate "Live" socket
  useEffect(() => {
    const fetchData = () => {
      const myAppt = getMyLatestAppointment();
      
      if (!myAppt || myAppt.status === AppointmentStatus.CANCELLED || myAppt.status === AppointmentStatus.COMPLETED) {
        setAppt(null);
        return;
      }
      
      setAppt(myAppt);
      const status = getQueueStatus(myAppt.department);
      const duration = getDepartmentDuration(myAppt.department);
      
      // Calculate people ahead: find index of my token in the list
      const myIndex = status.list.findIndex(a => a.id === myAppt.id);
      const peopleAhead = myIndex === -1 ? 0 : myIndex; // If 0th index, 0 people ahead (you are next in waiting)

      setQueueData({
        nowServing: status.nowServing,
        waitingCount: status.waitingCount,
        peopleAhead: peopleAhead,
        durationPerPerson: duration
      });
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCancel = async () => {
    if (appt && window.confirm('Cancel this appointment?')) {
      await cancelAppointment(appt.id);
      navigate('/');
    }
  };

  const toggleNotifs = () => {
    setNotifsEnabled(!notifsEnabled);
    if (!notifsEnabled) {
      addNotification("Subscribed", "You will receive queue updates.", "UPDATE");
    }
  };

  if (!appt) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-6 text-center">
        <div className="text-gray-400 text-6xl mb-4">🎫</div>
        <h2 className="text-xl font-bold text-gray-800">No Active Queue</h2>
        <p className="text-gray-500 mt-2">You don't have any appointments currently in the queue.</p>
        <button onClick={() => navigate('/book')} className="mt-6 text-teal-600 font-semibold">Book an Appointment</button>
      </div>
    );
  }

  const isMyTurn = appt.status === AppointmentStatus.SERVING;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Live Queue Status</h2>

      {/* Main Status Circle */}
      <div className="flex flex-col items-center mb-8">
        <div className={`w-48 h-48 rounded-full flex flex-col items-center justify-center border-8 shadow-inner mb-4 transition-colors ${
          isMyTurn ? 'border-green-500 bg-green-50' : 'border-teal-500 bg-white'
        }`}>
          <p className="text-gray-500 text-sm font-medium uppercase">Your Token</p>
          <h1 className={`text-5xl font-bold ${isMyTurn ? 'text-green-600' : 'text-teal-600'}`}>{appt.tokenNumber}</h1>
          {isMyTurn && <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded mt-2 animate-pulse">It's your turn!</span>}
        </div>
        
        {!isMyTurn && (
           <p className="text-gray-600 font-medium">
             Estimated Wait: <span className="text-gray-900 font-bold">{(queueData.peopleAhead + 1) * queueData.durationPerPerson} mins</span>
           </p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <p className="text-gray-400 text-xs uppercase mb-1">Now Serving</p>
          <p className="text-2xl font-bold text-gray-800">{queueData.nowServing}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <p className="text-gray-400 text-xs uppercase mb-1">People Ahead</p>
          <p className="text-2xl font-bold text-gray-800">{queueData.peopleAhead}</p>
        </div>
      </div>

      {/* Progress Bar (Visual) */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>In Queue</span>
          <span>Checked In</span>
          <span>Doctor</span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full ${isMyTurn ? 'bg-green-500 w-full' : 'bg-teal-500 w-2/3'} transition-all duration-1000`}
          ></div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button 
          onClick={toggleNotifs}
          className={`w-full py-3 rounded-xl font-bold border transition ${
            notifsEnabled ? 'bg-gray-100 text-gray-600 border-gray-200' : 'bg-blue-600 text-white border-blue-600'
          }`}
        >
          {notifsEnabled ? '🔕 Unsubscribe Updates' : '🔔 Get Notifications'}
        </button>

        <button 
          onClick={handleCancel}
          className="w-full py-3 rounded-xl font-medium text-red-500 border border-red-100 bg-white hover:bg-red-50"
        >
          Cancel Appointment
        </button>
      </div>
    </div>
  );
};

export default LiveQueue;

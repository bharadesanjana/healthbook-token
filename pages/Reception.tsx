
import React, { useEffect, useState } from 'react';
import { Department, Appointment, AppointmentStatus } from '../types';
import { receptionGetQueue, receptionCallNext, receptionGetCounts } from '../services/mockBackend';
import { Link } from 'react-router-dom';

const Reception: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<Department>(Department.GENERAL);
  const [queue, setQueue] = useState<Appointment[]>([]);
  const [nowServing, setNowServing] = useState<Appointment | undefined>(undefined);
  const [deptCounts, setDeptCounts] = useState<Record<Department, number>>({} as any);

  const refreshQueue = () => {
    const q = receptionGetQueue(selectedDept);
    setQueue(q);
    setNowServing(q.find(a => a.status === AppointmentStatus.SERVING));
    setDeptCounts(receptionGetCounts());
  };

  // Auto-refresh every 3s
  useEffect(() => {
    refreshQueue();
    const interval = setInterval(refreshQueue, 3000);
    return () => clearInterval(interval);
  }, [selectedDept]);

  const handleNext = () => {
    receptionCallNext(selectedDept);
    refreshQueue();
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Top Bar */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-800 text-white px-3 py-1 rounded font-bold text-sm">STAFF</div>
          <h1 className="font-bold text-lg hidden md:block">Reception Console</h1>
        </div>
        <Link to="/" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition">
          Exit to Patient View
        </Link>
      </header>

      <div className="p-4 max-w-6xl mx-auto">
        
        {/* Department Selector with Badges */}
        <div className="mb-6 overflow-x-auto pb-2">
          <div className="flex space-x-3">
            {Object.values(Department).map(dept => {
               const count = deptCounts[dept] || 0;
               return (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`relative px-5 py-3 rounded-xl shadow-sm font-medium whitespace-nowrap transition border ${
                    selectedDept === dept 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  {dept}
                  {count > 0 && (
                    <span className={`absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shadow-sm ${
                        selectedDept === dept ? 'bg-white text-blue-600' : 'bg-red-500 text-white'
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* NOW SERVING - LARGE CARD */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 border-t-8 border-green-500 h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
              <h2 className="text-gray-400 font-bold tracking-widest uppercase mb-4 text-xs">Now Serving</h2>
              {nowServing ? (
                <div className="z-10 w-full">
                  <div className="text-6xl font-black text-gray-900 mb-2">{nowServing.tokenNumber}</div>
                  <div className="bg-blue-50 rounded-lg p-3 mb-4 w-full">
                    <p className="text-xl text-blue-800 font-bold">{nowServing.patientName}</p>
                    {nowServing.phoneNumber && (
                        <p className="text-sm text-blue-600 font-mono mt-1">📞 {nowServing.phoneNumber}</p>
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mb-6">With: {nowServing.doctorName}</p>
                  
                  <button 
                    onClick={handleNext}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition"
                  >
                    COMPLETE & CALL NEXT ➡️
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-4xl font-bold text-gray-300 mb-4">IDLE</div>
                  <p className="text-gray-400 text-sm mb-6">No active patient in this room.</p>
                  <button 
                       onClick={handleNext}
                       className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg"
                     >
                       START QUEUE
                   </button>
                </>
              )}
            </div>
          </div>

          {/* UPCOMING LIST */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full min-h-[400px]">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-bold text-gray-700">Waiting List</h3>
                <span className="text-xs text-blue-600 font-bold bg-blue-100 px-2 py-1 rounded">
                    Total: {queue.filter(a => a.status === AppointmentStatus.WAITING).length}
                </span>
              </div>
              
              <div className="divide-y divide-gray-100 overflow-y-auto flex-1">
                {queue.filter(a => a.status === AppointmentStatus.WAITING).length === 0 ? (
                   <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8">
                       <span className="text-4xl mb-2">📭</span>
                       <p>No patients waiting.</p>
                   </div>
                ) : (
                  queue.filter(a => a.status === AppointmentStatus.WAITING).map((appt, index) => (
                    <div key={appt.id} className="p-4 hover:bg-gray-50 transition flex justify-between items-center group">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                             <p className="font-bold text-gray-800 text-lg">{appt.tokenNumber}</p>
                             <span className="text-xs bg-gray-100 text-gray-500 px-1.5 rounded">{appt.time}</span>
                          </div>
                          <p className="text-sm text-gray-600 font-medium">{appt.patientName}</p>
                          {appt.phoneNumber && (
                             <p className="text-xs text-gray-400 mt-0.5">📞 {appt.phoneNumber}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                         <span className="text-xs font-bold text-orange-400 bg-orange-50 px-2 py-1 rounded">WAITING</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Reception;

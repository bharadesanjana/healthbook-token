import React, { useEffect, useState } from 'react';
import { getAllMyAppointments } from '../services/mockBackend';
import { Appointment } from '../types';

const MyAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    setAppointments(getAllMyAppointments());
  }, []);

  return (
    <div className="p-5 pb-24">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Appointments</h2>
      
      {appointments.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No appointments found.</p>
      ) : (
        <div className="space-y-4">
          {appointments.map(appt => (
            <div key={appt.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">{appt.doctorName}</h3>
                  <p className="text-sm text-teal-600 font-medium">{appt.department}</p>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-bold ${
                  appt.status === 'CANCELLED' ? 'bg-red-100 text-red-600' : 
                  appt.status === 'COMPLETED' ? 'bg-gray-100 text-gray-600' : 
                  'bg-green-100 text-green-600'
                }`}>
                  {appt.status}
                </div>
              </div>
              
              <div className="text-sm text-gray-500 mb-4">
                <p>📅 {appt.date} at {appt.time}</p>
                <p className="mt-1">🎟️ Token: <span className="text-gray-900 font-mono font-bold">{appt.tokenNumber}</span></p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                 {/* Simulate Reschedule as Cancel + Rebook */}
                 <button className="flex-1 py-2 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                   Reschedule
                 </button>
                 <button className="flex-1 py-2 bg-teal-50 text-teal-700 rounded-lg text-xs font-bold hover:bg-teal-100">
                   View Ticket
                 </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;

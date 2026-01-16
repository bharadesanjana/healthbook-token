
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DOCTORS, HOSPITALS, bookAppointment, getCurrentUser } from '../services/mockBackend';
import { Department } from '../types';

const BookAppointment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedDept = (location.state as any)?.dept || Department.GENERAL;

  // Personal Info
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');

  // Booking Details
  const [hospital] = useState(localStorage.getItem('hb_selected_hospital') || HOSPITALS[0]);
  const [department, setDepartment] = useState<Department>(preSelectedDept);
  
  // Filter doctors based on department
  const availableDoctors = DOCTORS.filter(d => d.department === department);
  const [doctorId, setDoctorId] = useState(availableDoctors.length > 0 ? availableDoctors[0].id : '');
  
  // Date & Time
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('Morning (09:00 - 12:00)');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Pre-fill user data
    const user = getCurrentUser();
    if (user) {
        setPatientName(user.name);
        setPhone(user.phone);
    } else {
        // Safety: If not logged in, go back to login
        navigate('/');
    }
  }, [navigate]);

  const selectedDoctorObj = DOCTORS.find(d => d.id === doctorId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // We use the selected slot as the base time
    const displayTime = timeSlot.split(' ')[0]; 
    
    const appointment = await bookAppointment(
      patientName, 
      phone,
      hospital,
      doctorId,
      department,
      date,
      displayTime
    );

    setLoading(false);
    navigate('/confirmation', { state: { appointment } });
  };

  return (
    <div className="p-5 bg-white min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Book Appointment</h2>
      
      <div className="bg-red-50 border border-red-100 rounded-lg p-3 mb-6">
        <p className="text-xs text-red-600 font-medium text-center">
          ⚠️ In case of emergency, please contact the hospital directly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Personal Details Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Patient Details</h3>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter full name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
              readOnly // Lock name as it comes from profile
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input 
              type="tel" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter contact number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="border-t border-gray-100"></div>

        {/* Clinical Details Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Clinical Details</h3>

          {/* Hospital - Read Only Display */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center justify-between">
             <div className="flex items-center space-x-2">
                <span className="text-xl">🏥</span>
                <span className="text-sm text-blue-900 font-bold">{hospital}</span>
             </div>
             <span className="text-xs text-blue-500 font-medium uppercase tracking-wide">Selected</span>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Department</label>
            <select 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={department}
              onChange={(e) => {
                  const newDept = e.target.value as Department;
                  setDepartment(newDept);
                  const newDocs = DOCTORS.filter(d => d.department === newDept);
                  if(newDocs.length > 0) setDoctorId(newDocs[0].id);
              }}
              required
            >
              {Object.values(Department).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {/* Doctor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Choose Doctor / Resource</label>
            <select 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              required
            >
              {availableDoctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            {selectedDoctorObj && (
                <div className="mt-2 flex items-center text-sm text-teal-700 bg-teal-50 p-2 rounded-lg border border-teal-100">
                    <span className="mr-2">⏰</span>
                    <span>Available: <strong>{selectedDoctorObj.availability}</strong></span>
                </div>
            )}
          </div>

          {/* Date & Time Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input 
                type="date" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
                <select 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    required
                >
                    <option>Morning (09:00 - 12:00)</option>
                    <option>Afternoon (12:00 - 16:00)</option>
                    <option>Evening (16:00 - 20:00)</option>
                </select>
            </div>
          </div>
          <p className="text-xs text-gray-400 ml-1">
            * Exact time is determined by your token sequence.
          </p>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg mt-8 hover:bg-teal-700 transition"
        >
          {loading ? 'Processing...' : 'Confirm Token'}
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;

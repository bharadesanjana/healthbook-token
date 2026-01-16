import React from 'react';
import { useNavigate } from 'react-router-dom';

const HospitalMap: React.FC = () => {
  const navigate = useNavigate();

  const floors = [
    {
      level: '2nd Floor',
      areas: [
        { name: 'Laboratory & X-Ray', color: 'bg-purple-100 text-purple-800 border-purple-200', icon: '🧪' },
        { name: 'Eye Care Dept', color: 'bg-teal-50 text-teal-800 border-teal-100', icon: '👁️' },
        { name: 'Orthopedic Wing', color: 'bg-teal-50 text-teal-800 border-teal-100', icon: '🦴' }
      ]
    },
    {
      level: '1st Floor',
      areas: [
        { name: 'General Physician', color: 'bg-teal-50 text-teal-800 border-teal-100', icon: '🩺' },
        { name: 'Dental Clinic', color: 'bg-teal-50 text-teal-800 border-teal-100', icon: '🦷' },
        { name: 'Waiting Area B', color: 'bg-gray-100 text-gray-600 border-gray-200', icon: '🪑' }
      ]
    },
    {
      level: 'Ground Floor',
      areas: [
        { name: 'Reception & Help Desk', color: 'bg-blue-100 text-blue-800 border-blue-200', icon: '💁' },
        { name: 'Pharmacy', color: 'bg-green-100 text-green-800 border-green-200', icon: '💊' },
        { name: 'Emergency / Trauma', color: 'bg-red-100 text-red-800 border-red-200', icon: '🚨' }
      ]
    }
  ];

  return (
    <div className="p-5 pb-24 bg-gray-50 min-h-screen">
      <div className="flex items-center space-x-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white shadow-sm text-gray-600">
            ←
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Hospital Map</h2>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 text-center">Building Layout</h3>
        
        <div className="space-y-6 relative">
            {/* Visual connector line */}
            <div className="absolute left-4 top-4 bottom-4 w-1 bg-gray-100 rounded-full"></div>

            {floors.map((floor, idx) => (
                <div key={idx} className="relative pl-8">
                    {/* Floor Label */}
                    <div className="absolute -left-1 top-0 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md z-10">
                        {floor.level}
                    </div>
                    
                    {/* Floor Plan Grid */}
                    <div className="grid grid-cols-2 gap-3 mt-4 p-4 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                        {floor.areas.map((area, areaIdx) => (
                            <div key={areaIdx} className={`p-3 rounded-lg border shadow-sm flex flex-col items-center text-center justify-center h-24 ${area.color} ${areaIdx === 2 ? 'col-span-2' : ''}`}>
                                <span className="text-2xl mb-1">{area.icon}</span>
                                <span className="text-xs font-bold leading-tight">{area.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <div className="flex items-start space-x-3">
            <span className="text-2xl">ℹ️</span>
            <div>
                <h4 className="font-bold text-blue-900 text-sm">Need help navigating?</h4>
                <p className="text-xs text-blue-700 mt-1">Ask our staff at the Ground Floor Reception or look for the blue guidance lines on the floor.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalMap;
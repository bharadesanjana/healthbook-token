
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Department } from '../types';
import { getQueueStatus, getDepartmentDuration } from '../services/mockBackend';

interface ServiceStat {
  dept: Department;
  nowServing: string;
  waitingCount: number;
  estWaitTime: number;
}

const Services: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<ServiceStat[]>([]);

  useEffect(() => {
    // Calculate stats including wait time
    const allStats = Object.values(Department).map(dept => {
        const status = getQueueStatus(dept);
        const duration = getDepartmentDuration(dept);

        return {
            dept,
            nowServing: status.nowServing,
            waitingCount: status.waitingCount,
            estWaitTime: status.waitingCount * duration
        };
    });
    setStats(allStats);
  }, []);

  const serviceList = [
    {
      id: Department.EMERGENCY,
      name: 'Emergency / Trauma',
      desc: 'Immediate care for critical conditions.',
      icon: '🚨',
      bg: 'bg-red-50',
      border: 'border-red-200',
      btn: 'bg-red-600 hover:bg-red-700'
    },
    {
      id: Department.LAB,
      name: 'Laboratory',
      desc: 'Blood tests, Pathology, X-Rays & Scans.',
      icon: '🧪',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      btn: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      id: Department.PHARMACY,
      name: 'Pharmacy',
      desc: 'Medicine dispensing and consultations.',
      icon: '💊',
      bg: 'bg-green-50',
      border: 'border-green-200',
      btn: 'bg-green-600 hover:bg-green-700'
    },
    {
      id: Department.GENERAL,
      name: 'General Physician',
      desc: 'Routine checkups and fever management.',
      icon: '🩺',
      bg: 'bg-white',
      border: 'border-gray-100',
      btn: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      id: Department.DENTIST,
      name: 'Dentist',
      desc: 'Dental care, cleaning, and surgeries.',
      icon: '🦷',
      bg: 'bg-white',
      border: 'border-gray-100',
      btn: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      id: Department.EYE,
      name: 'Eye Care',
      desc: 'Vision testing and optical care.',
      icon: '👁️',
      bg: 'bg-white',
      border: 'border-gray-100',
      btn: 'bg-teal-600 hover:bg-teal-700'
    }
  ];

  const handleBook = (dept: Department) => {
    navigate('/book', { state: { dept } });
  };

  const getWaitTime = (dept: Department) => {
      const stat = stats.find(s => s.dept === dept);
      return stat ? stat.estWaitTime : 0;
  };

  const getPeopleAhead = (dept: Department) => {
    const stat = stats.find(s => s.dept === dept);
    return stat ? stat.waitingCount : 0;
  };

  return (
    <div className="p-5 pb-24 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Services & Queues</h2>

      {/* Services List */}
      <div className="space-y-4 mb-8">
        {serviceList.map(service => {
            const waitTime = getWaitTime(service.id);
            const people = getPeopleAhead(service.id);
            return (
                <div key={service.id} className={`${service.bg} p-5 rounded-xl shadow-sm border ${service.border} flex flex-col relative overflow-hidden`}>
                    <div className="flex items-start justify-between mb-2 z-10">
                        <div className="flex items-center space-x-3">
                            <span className="text-3xl bg-white/50 p-2 rounded-lg backdrop-blur-sm">{service.icon}</span>
                            <div>
                                <h3 className="font-bold text-gray-900">{service.name}</h3>
                                <p className="text-sm text-gray-500 leading-tight mt-1">{service.desc}</p>
                            </div>
                        </div>
                    </div>

                    {/* Wait Time Indicator */}
                    <div className="mt-4 flex items-center justify-between bg-white/60 p-2 rounded-lg backdrop-blur-sm">
                        <div className="text-xs text-gray-600">
                            <span className="font-bold block text-lg">{people}</span>
                            People Waiting
                        </div>
                        <div className="text-right text-xs text-gray-600">
                             <span className={`font-bold block text-lg ${waitTime > 30 ? 'text-red-600' : 'text-green-600'}`}>~{waitTime} min</span>
                             Est. Wait Time
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => handleBook(service.id)}
                        className={`mt-4 w-full ${service.btn} text-white py-3 rounded-xl font-bold text-sm shadow transition`}
                    >
                        {service.id === Department.EMERGENCY ? 'Check-In Emergency' : 'Join Queue'}
                    </button>
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default Services;

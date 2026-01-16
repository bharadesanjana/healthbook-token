
import React, { useEffect, useState } from 'react';
import { fetchNotifications, markNotificationsRead } from '../services/mockBackend';
import { NotificationItem } from '../types';

const Notifications: React.FC = () => {
  const [notifs, setNotifs] = useState<NotificationItem[]>([]);

  useEffect(() => {
    setNotifs(fetchNotifications());
    // Mark as read when opening page
    markNotificationsRead();
  }, []);

  return (
    <div className="p-5 pb-24">
       <h2 className="text-2xl font-bold text-gray-800 mb-6">Notifications</h2>
       
       <div className="space-y-4">
        {notifs.length === 0 && (
            <div className="flex flex-col items-center justify-center pt-20 text-gray-400">
                <span className="text-4xl mb-2">🔕</span>
                <p>No notifications yet.</p>
            </div>
        )}
        
        {notifs.map(n => (
          <div key={n.id} className={`p-4 rounded-xl shadow-sm border-l-4 flex items-start space-x-3 transition-all ${n.read ? 'bg-gray-50 border-gray-300 opacity-80' : 'bg-white border-teal-500'}`}>
            <div className="mt-1 text-xl">
              {n.type === 'UPCOMING' ? '🗓️' : n.type === 'DELAY' ? '⚠️' : 'ℹ️'}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 text-sm flex justify-between">
                {n.title}
                {!n.read && <span className="w-2 h-2 bg-red-500 rounded-full"></span>}
              </h4>
              <p className="text-gray-600 text-xs mt-1 leading-relaxed">{n.message}</p>
              <p className="text-gray-400 text-[10px] mt-2 text-right">{new Date(n.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
            </div>
          </div>
        ))}
       </div>
    </div>
  );
};

export default Notifications;

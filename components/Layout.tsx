
import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { getUnreadNotificationCount } from '../services/mockBackend';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);
  
  // Routes where the bottom nav should be hidden
  const isReception = location.pathname.includes('/reception');
  const isHospitalSelect = location.pathname === '/hospitals';
  const isLogin = location.pathname === '/';

  // Check for notifications every few seconds to update badge
  useEffect(() => {
    const checkUnread = () => {
        setUnreadCount(getUnreadNotificationCount());
    };
    checkUnread();
    const interval = setInterval(checkUnread, 3000);
    return () => clearInterval(interval);
  }, []);

  // Do not show bottom nav on Auth, Reception or Hospital Selection screens
  if (isReception || isHospitalSelect || isLogin) {
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  }

  const navItems = [
    { name: 'Home', path: '/dashboard', icon: '🏠' },
    { name: 'Appts', path: '/appointments', icon: '📅' },
    { name: 'Notifs', path: '/notifications', icon: '🔔', hasBadge: unreadCount > 0 },
    { name: 'Services', path: '/services', icon: '🏥' },
    { name: 'Account', path: '/account', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col mx-auto max-w-md shadow-2xl overflow-hidden relative">
      {/* Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="flex justify-around items-center py-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative flex flex-col items-center justify-center space-y-1 ${
                  isActive ? 'text-teal-600' : 'text-gray-400'
                }`}
              >
                <div className="relative">
                    <span className="text-xl">{item.icon}</span>
                    {item.hasBadge && (
                        <span className="absolute -top-1 -right-1 block w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    )}
                </div>
                <span className="text-xs font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;

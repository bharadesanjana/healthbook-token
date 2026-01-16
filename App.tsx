
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import HospitalSelection from './pages/HospitalSelection';
import BookAppointment from './pages/BookAppointment';
import AppointmentConfirmation from './pages/AppointmentConfirmation';
import LiveQueue from './pages/LiveQueue';
import MyAppointments from './pages/MyAppointments';
import Notifications from './pages/Notifications';
import Reception from './pages/Reception';
import Account from './pages/Account';
import Services from './pages/Services';
import HospitalMap from './pages/HospitalMap';
import Login from './pages/Login';
import Signup from './pages/Signup';
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Auth routes (NO Layout) */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App routes (WITH Layout) */}
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="hospitals" element={<HospitalSelection />} />
                <Route path="dashboard" element={<Home />} />
                <Route path="book" element={<BookAppointment />} />
                <Route path="confirmation" element={<AppointmentConfirmation />} />
                <Route path="live-queue" element={<LiveQueue />} />
                <Route path="appointments" element={<MyAppointments />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="account" element={<Account />} />
                <Route path="reception" element={<Reception />} />
                <Route path="services" element={<Services />} />
                <Route path="map" element={<HospitalMap />} />
              </Routes>
            </Layout>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import AuthLayout from './layouts/AuthLayout';
import Dashboard from './pages/Dashboard';
import MathGapProfile from './pages/MathGapProfile';
import GuidedPractice from './pages/GuidedPractice';
import VisualRefresher from './pages/VisualRefresher';
import Login from './pages/Login';
import Register from './pages/Register';
import Subscription from './pages/Subscription';
import Home from './pages/Home';
import Settings from './pages/Settings';
import Compliance from './pages/Compliance';
import Reports from './pages/Reports';
import Curriculum from './pages/Curriculum';
import Sofia from './pages/Sofia';
import Luna from './pages/Luna';
import Planner from './pages/Planner';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import { LanguageProvider } from './contexts/LanguageContext';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          {/* Authenticated Application Routes */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/marco-gap" element={<MathGapProfile />} />
            <Route path="/practice" element={<GuidedPractice />} />
            <Route path="/refresher" element={<VisualRefresher />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/sofia" element={<Sofia />} />
            <Route path="/luna" element={<Luna />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Public / Outer Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/subscription" element={<Subscription />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;

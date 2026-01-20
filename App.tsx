
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Layout from './components/layout/Layout';
import ProtectedRoute from './components/shared/ProtectedRoute';
import LoadingSpinner from './components/shared/LoadingSpinner';

const HomePage = lazy(() => import('./pages/HomePage'));
const MajorsPage = lazy(() => import('./pages/MajorsPage'));
const MajorDetailPage = lazy(() => import('./pages/MajorDetailPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ConsultationPage = lazy(() => import('./pages/ConsultationPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Layout>
          <Suspense fallback={<div className="flex justify-center items-center h-screen"><LoadingSpinner /></div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/majors" element={<MajorsPage />} />
              <Route path="/majors/:majorId" element={<MajorDetailPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/login" element={<LoginPage />} />
              
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Suspense>
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;

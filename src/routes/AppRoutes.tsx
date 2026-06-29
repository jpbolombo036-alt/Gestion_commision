import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import AdminRoute from '../components/AdminRoute'
import DoctorRoute from '../components/DoctorRoute'
import Login from '../pages/Login'
import AdminDashboard from '../pages/admin/dashboard'
import AdminDoctorsPage from '../pages/admin/doctors'
import AdminDoctorCreatePage from '../pages/admin/doctors/create'
import AdminPatientsPage from '../pages/admin/patients'
import AdminPrescriptionsPage from '../pages/admin/prescriptions'
import AdminPrescriptionCreatePage from '../pages/admin/prescriptions/create'
import AdminCommissionsPage from '../pages/admin/commissions'
import AdminPaymentsPage from '../pages/admin/payments'
import DoctorDashboard from '../pages/doctor/dashboard'
import DoctorPrescriptionsPage from '../pages/doctor/prescriptions'
import DoctorCommissionsPage from '../pages/doctor/commissions'
import DoctorWalletPage from '../pages/doctor/wallet'
import NotFoundPage from '../pages/NotFound'
import MainLayout from '../layouts/MainLayout'

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/doctors" element={
            <AdminRoute>
              <AdminDoctorsPage />
            </AdminRoute>
          } />
          <Route path="/doctors/new" element={
            <AdminRoute>
              <AdminDoctorCreatePage />
            </AdminRoute>
          } />
          <Route path="/patients" element={
            <AdminRoute>
              <AdminPatientsPage />
            </AdminRoute>
          } />
          <Route path="/prescriptions" element={
            <AdminRoute>
              <AdminPrescriptionsPage />
            </AdminRoute>
          } />
          <Route path="/prescriptions/new" element={
            <AdminRoute>
              <AdminPrescriptionCreatePage />
            </AdminRoute>
          } />
          <Route path="/commissions" element={
            <AdminRoute>
              <AdminCommissionsPage />
            </AdminRoute>
          } />
          <Route path="/payments" element={
            <AdminRoute>
              <AdminPaymentsPage />
            </AdminRoute>
          } />
          <Route path="/doctor/dashboard" element={
            <DoctorRoute>
              <DoctorDashboard />
            </DoctorRoute>
          } />
          <Route path="/doctor/prescriptions" element={
            <DoctorRoute>
              <DoctorPrescriptionsPage />
            </DoctorRoute>
          } />
          <Route path="/doctor/commissions" element={
            <DoctorRoute>
              <DoctorCommissionsPage />
            </DoctorRoute>
          } />
          <Route path="/doctor/wallet" element={
            <DoctorRoute>
              <DoctorWalletPage />
            </DoctorRoute>
          } />
        </Route>
      </Route>

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default AppRoutes

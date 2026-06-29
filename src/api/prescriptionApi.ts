import api from './axios';
import { User, Doctor, Patient, Prescription, Commission, VirtualWallet, Payment } from '../dto/prescription';

export const login = async (email: string, password: string) => {
  const response = await api.post('/api/auth/login', { email, password });
  return response.data;
};

export const fetchDoctors = async () => {
  const response = await api.get<{ content: Doctor[] }>('/api/admin/doctors');
  return response.data;
};

export const createDoctor = async (data: Partial<Doctor>) => {
  const response = await api.post<Doctor>('/api/admin/doctors', data);
  return response.data;
};

export const toggleDoctorStatus = async (doctorId: string) => {
  const response = await api.patch(`/api/admin/doctors/${doctorId}/toggle-status`);
  return response.data;
};

export const fetchPatients = async () => {
  const response = await api.get<{ content: Patient[] }>('/api/admin/patients');
  return response.data;
};

export const createPatient = async (data: Partial<Patient>) => {
  const response = await api.post<Patient>('/api/admin/patients', data);
  return response.data;
};

export const fetchPrescriptions = async (params?: any) => {
  const response = await api.get<{ content: Prescription[] }>('/api/admin/prescriptions', { params });
  return response.data;
};

export const createPrescription = async (data: {
  doctorId: string;
  patientId: string;
  processedById: string;
  totalAmount: number;
  notes?: string;
}) => {
  const response = await api.post<Prescription>('/api/admin/prescriptions', {
    doctor: { id: data.doctorId },
    patient: { id: data.patientId },
    processedBy: { id: data.processedById },
    totalAmount: data.totalAmount,
    notes: data.notes
  });
  return response.data;
};

export const fetchCommissions = async () => {
  const response = await api.get<{ content: Commission[] }>('/api/admin/commissions');
  return response.data;
};

export const processPayment = async (doctorId: string, paymentDetails: {
  method: string;
  reference: string;
  note: string;
}) => {
  const response = await api.post(
    `/api/admin/payments/doctor/${doctorId}/full`,
    paymentDetails
  );
  return response.data;
};

export const fetchWallet = async (doctorId: string) => {
  const response = await api.get<VirtualWallet>(`/api/doctor/wallet/${doctorId}`);
  return response.data;
};

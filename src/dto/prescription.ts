export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'DOCTOR';
  active: boolean;
  createdAt: string;
}

export interface Doctor {
  id: string;
  user: User;
  fullName: string;
  specialty: string;
  licenseNo: string;
  phone: string;
  isActive: boolean;
}

export interface Patient {
  id: string;
  fullName: string;
  dateOfBirth: string;
  phone: string;
  createdAt: string;
}

export interface Prescription {
  id: string;
  doctor: Doctor;
  patient: Patient;
  processedBy: User;
  prescriptionDate: string;
  totalAmount: number;
  status: 'PENDING' | 'VALIDATED' | 'CANCELLED';
  notes: string;
  createdAt: string;
  commission: Commission;
}

export interface Commission {
  id: string;
  prescription: Prescription;
  doctor: Doctor;
  baseAmount: number;
  rate: number;
  commissionAmount: number;
  status: 'PENDING' | 'PAID';
  createdAt: string;
}

export interface VirtualWallet {
  id: string;
  doctor: Doctor;
  balance: number;
  totalEarned: number;
  totalPaid: number;
  updatedAt: string;
}

export interface Payment {
  id: string;
  doctor: Doctor;
  paidBy: User;
  amount: number;
  paymentDate: string;
  method: string;
  reference: string;
  note: string;
}

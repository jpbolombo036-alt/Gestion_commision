import React from 'react'
import { DollarSign } from 'lucide-react'

export default function DoctorCommissionsPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Mes Commissions</h1>
        <p className="text-slate-500 dark:text-slate-400">Commissions en attente et payées</p>
      </div>
      <div className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900 text-center">
        <DollarSign className="h-16 w-16 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">Module Mes Commissions - À implémenter (onglets Pending/Paid)</p>
      </div>
    </div>
  )
}

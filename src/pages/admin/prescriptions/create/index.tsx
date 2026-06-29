import React from 'react'
import { DollarSign } from 'lucide-react'

export default function AdminPrescriptionCreatePage() {
  return (
    <div className="space-y-6 p-6">
      <div className="rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Nouvelle ordonnance</h1>
        <p className="text-slate-500 dark:text-slate-400">Créer une ordonnance (wizard multi-étapes)</p>
      </div>
      <div className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900 text-center">
        <DollarSign className="h-16 w-16 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">Création d'ordonnance - À implémenter (étapes: médecin → patient → montant → révision commission 5%)</p>
      </div>
    </div>
  )
}

import React from 'react'
import { CreditCard } from 'lucide-react'

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Paiements</h1>
        <p className="text-slate-500 dark:text-slate-400">Gestion des paiements aux médecins</p>
      </div>
      <div className="rounded-[2rem] bg-white p-8 shadow-soft dark:bg-slate-900 text-center">
        <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500">Module Paiements - À implémenter (traiter paiement, historique, filtres date/médecin)</p>
      </div>
    </div>
  )
}

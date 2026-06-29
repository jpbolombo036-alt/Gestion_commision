import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, FileText, DollarSign, Loader2 } from 'lucide-react'
import StatCard from '../../../components/StatCard'
import { fetchWallet } from '../../../api/prescriptionApi'
import { useAuth } from '../../../hooks/useAuth'

export default function DoctorDashboard() {
  const { user } = useAuth()
  const [wallet, setWallet] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user?.id) {
      loadWallet()
    }
  }, [user])

  const loadWallet = async () => {
    try {
      const data = await fetchWallet(user!.id)
      setWallet(data)
    } catch (err) {
      console.error('Erreur chargement wallet', err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-sky-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-[2.5rem] bg-white p-6 shadow-soft dark:bg-slate-900"
      >
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Tableau de bord Médecin</h1>
        <p className="text-slate-500 dark:text-slate-400">Bienvenue, {user?.name}</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Solde"
          value={wallet ? `${wallet.balance}€` : '0€'}
          description="Solde actuel"
          icon={<DollarSign className="h-6 w-6 text-emerald-600" />}
          panelClass="bg-emerald-50 dark:bg-emerald-500/10"
        />
        <StatCard
          title="Total gagné"
          value={wallet ? `${wallet.totalEarned}€` : '0€'}
          description="Commissions totales"
          icon={<DollarSign className="h-6 w-6 text-sky-600" />}
          panelClass="bg-sky-50 dark:bg-sky-500/10"
        />
        <StatCard
          title="Total payé"
          value={wallet ? `${wallet.totalPaid}€` : '0€'}
          description="Paiements reçus"
          icon={<FileText className="h-6 w-6 text-amber-600" />}
          panelClass="bg-amber-50 dark:bg-amber-500/10"
        />
      </div>
    </div>
  )
}

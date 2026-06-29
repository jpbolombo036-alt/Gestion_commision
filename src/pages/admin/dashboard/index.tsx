import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, FileText, DollarSign, Clock, Loader2 } from 'lucide-react'
import StatCard from '../../../components/StatCard'
import { fetchDoctors, fetchPrescriptions, fetchCommissions } from '../../../api/prescriptionApi'
import { useAuth } from '../../../hooks/useAuth'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    doctors: 0,
    prescriptions: 0,
    commissions: 0,
    pendingPayments: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const [doctorsData, prescriptionsData, commissionsData] = await Promise.all([
        fetchDoctors(),
        fetchPrescriptions(),
        fetchCommissions()
      ])
      setStats({
        doctors: doctorsData.content?.length || 0,
        prescriptions: prescriptionsData.content?.length || 0,
        commissions: commissionsData.content?.length || 0,
        pendingPayments: commissionsData.content?.filter((c: any) => c.status === 'PENDING').length || 0
      })
    } catch (err) {
      console.error('Erreur chargement stats', err)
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
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Tableau de bord Admin</h1>
        <p className="text-slate-500 dark:text-slate-400">Vue d'ensemble de la gestion des ordonnances</p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Médecins"
          value={stats.doctors.toString()}
          description="Médecins inscrits"
          icon={<Users className="h-6 w-6 text-sky-600" />}
          panelClass="bg-sky-50 dark:bg-sky-500/10"
        />
        <StatCard
          title="Ordonnances"
          value={stats.prescriptions.toString()}
          description="Total ordonnances"
          icon={<FileText className="h-6 w-6 text-emerald-600" />}
          panelClass="bg-emerald-50 dark:bg-emerald-500/10"
        />
        <StatCard
          title="Commissions"
          value={stats.commissions.toString()}
          description="Total commissions"
          icon={<DollarSign className="h-6 w-6 text-amber-600" />}
          panelClass="bg-amber-50 dark:bg-amber-500/10"
        />
        <StatCard
          title="Paiements en attente"
          value={stats.pendingPayments.toString()}
          description="Commissions à payer"
          icon={<Clock className="h-6 w-6 text-rose-600" />}
          panelClass="bg-rose-50 dark:bg-rose-500/10"
        />
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Search, UserPlus, Loader2 } from 'lucide-react'
import { fetchDoctors, createDoctor, toggleDoctorStatus } from '../../../api/prescriptionApi'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../../../components/ToastProvider'

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      const data = await fetchDoctors()
      setDoctors(data.content || data || [])
    } catch (err) {
      console.error('Erreur chargement médecins', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleStatus = async (doctorId: string) => {
    try {
      await toggleDoctorStatus(doctorId)
      setDoctors(doctors.map(d => 
        d.id === doctorId ? { ...d, isActive: !d.isActive } : d
      ))
      showToast('success', 'Statut mis à jour', 'Le statut du médecin a été modifié.')
    } catch {
      showToast('error', 'Erreur', 'Impossible de changer le statut.')
    }
  }

  const filteredDoctors = doctors.filter(d =>
    d.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialty?.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Médecins</h1>
            <p className="text-slate-500 dark:text-slate-400">Gestion des médecins</p>
          </div>
          <button
            onClick={() => navigate('/doctors/new')}
            className="flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
          >
            <UserPlus className="h-5 w-5" />
            Nouveau médecin
          </button>
        </div>
      </motion.div>

      <div className="rounded-[2rem] bg-white p-6 shadow-soft dark:bg-slate-900">
        <div className="mb-4 relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par nom ou spécialité..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border-none bg-slate-50 py-3 pl-12 pr-4 text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-sky-400 dark:bg-slate-950"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-4 border border-slate-200 dark:border-slate-700">
            <thead>
              <tr className="text-xs font-extrabold uppercase tracking-[0.15em] text-slate-400">
                <th className="px-4 py-2">Nom complet</th>
                <th className="px-4 py-2">Spécialité</th>
                <th className="px-4 py-2">N° Licence</th>
                <th className="px-4 py-2">Téléphone</th>
                <th className="px-4 py-2 text-right">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <motion.tr
                  key={doctor.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="group"
                >
                  <td className="rounded-l-2xl bg-slate-50/50 p-4 dark:bg-slate-800/30">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{doctor.fullName}</span>
                  </td>
                  <td className="bg-slate-50/50 p-4 dark:bg-slate-800/30">
                    <span className="text-sm text-slate-600">{doctor.specialty}</span>
                  </td>
                  <td className="bg-slate-50/50 p-4 dark:bg-slate-800/30">
                    <span className="text-sm text-slate-600">{doctor.licenseNo}</span>
                  </td>
                  <td className="bg-slate-50/50 p-4 dark:bg-slate-800/30">
                    <span className="text-sm text-slate-600">{doctor.phone}</span>
                  </td>
                  <td className="rounded-r-2xl bg-slate-50/50 p-4 text-right dark:bg-slate-800/30">
                    <button
                      onClick={() => handleToggleStatus(doctor.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold ${
                        doctor.isActive
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {doctor.isActive ? 'Actif' : 'Inactif'}
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

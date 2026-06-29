import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  UserPlus,
  FileText,
  DollarSign,
  CreditCard,
  Wallet,
  UserCircle,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const adminMenuItems = [
  { label: 'Tableau de bord', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Médecins', to: '/doctors', icon: Users },
  { label: 'Patients', to: '/patients', icon: UserPlus },
  { label: 'Ordonnances', to: '/prescriptions', icon: FileText },
  { label: 'Commissions', to: '/commissions', icon: DollarSign },
  { label: 'Paiements', to: '/payments', icon: CreditCard },
  { label: 'Mon Profil', to: '/profil', icon: UserCircle },
]

const doctorMenuItems = [
  { label: 'Tableau de bord', to: '/doctor/dashboard', icon: LayoutDashboard },
  { label: 'Mes Ordonnances', to: '/doctor/prescriptions', icon: FileText },
  { label: 'Mes Commissions', to: '/doctor/commissions', icon: DollarSign },
  { label: 'Mon Portefeuille', to: '/doctor/wallet', icon: Wallet },
  { label: 'Mon Profil', to: '/profil', icon: UserCircle },
]

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const { user } = useAuth()
  const isAdmin = user?.role === 'ADMIN'
  const menuItems = isAdmin ? adminMenuItems : doctorMenuItems

  return (
    <aside className={`fixed left-0 top-0 z-20 hidden h-screen flex-col border-r-2 border-slate-200 bg-white backdrop-blur-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 md:flex ${collapsed ? 'w-16' : 'w-72'}`}>
      <div className="flex flex-col h-full" style={{ paddingTop: '17px' }}>
        <div className={`flex items-center gap-3 px-4 py-4 border-b-2 border-slate-200 bg-white shadow-md transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 ${collapsed ? 'justify-center' : ''}`}>
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
            <FileText className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">Medical Prescription</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Gestion des ordonnances</p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto hide-scrollbar px-3 py-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-300 ${collapsed ? 'justify-center' : ''} ${
                    isActive
                      ? 'bg-sky-100 text-sky-700 shadow-soft dark:bg-sky-500/20 dark:text-sky-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`
                }
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span className="text-sm font-medium truncate">{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto px-3 pb-3">
          {!collapsed && (
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-900 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900">MP</div>
          )}
        </div>
      </div>
    </aside>
    )
  }

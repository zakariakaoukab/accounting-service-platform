import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calculator,
  FileText,
  FileCheck,
  FileSpreadsheet,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react'

const navigation = [
  { name: 'Tableau de bord', href: '/', icon: LayoutDashboard },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Saisie comptable', href: '/saisie', icon: BookOpen },
  { name: 'Calculs fiscaux', href: '/calculs-fiscaux', icon: Calculator },
  { name: 'États financiers', href: '/etats-financiers', icon: FileText },
  { name: 'Déclarations', href: '/declarations', icon: FileCheck },
  { name: 'Facturation', href: '/facturation', icon: FileSpreadsheet },
  { name: 'Paramètres', href: '/parametres', icon: Settings },
]

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="relative bg-surface arabesque-pattern border-r border-border/50 flex flex-col"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-border/50">
          <motion.div
            animate={{ opacity: collapsed ? 0 : 1 }}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-background font-bold text-sm">CM</span>
            </div>
            <span className="font-serif text-lg font-semibold text-white whitespace-nowrap">
              ComptaMaroc
            </span>
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                    isActive
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-muted-foreground hover:bg-surfaceLight hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-primary')} />
                    <motion.span
                      animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      {item.name}
                    </motion.span>
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-surfaceLight border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-muted-foreground" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-muted-foreground" />
          )}
        </button>

        {/* User section */}
        <div className="p-3 border-t border-border/50">
          <motion.div
            animate={{ opacity: collapsed ? 0 : 1 }}
            className="flex items-center gap-3 px-2 py-2"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-primary text-xs font-semibold">MA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">M. Alami</p>
              <p className="text-xs text-muted-foreground truncate">Comptable</p>
            </div>
          </motion.div>
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-error transition-colors">
            <LogOut className="w-4 h-4" />
            <motion.span
              animate={{ opacity: collapsed ? 0 : 1 }}
              className="overflow-hidden whitespace-nowrap"
            >
              Déconnexion
            </motion.span>
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  )
}

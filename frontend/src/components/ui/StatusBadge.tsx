import { cn } from '@/lib/utils'
import { CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react'

interface StatusBadgeProps {
  status: string
  className?: string
}

const statusConfig: Record<string, { color: string, icon: any, label: string }> = {
  conforme: {
    color: 'bg-success/10 text-success border-success/20',
    icon: CheckCircle,
    label: 'Conforme',
  },
  deposee: {
    color: 'bg-success/10 text-success border-success/20',
    icon: CheckCircle,
    label: 'Déposée',
  },
  cloture: {
    color: 'bg-success/10 text-success border-success/20',
    icon: CheckCircle,
    label: 'Clôturé',
  },
  en_attente: {
    color: 'bg-warning/10 text-warning border-warning/20',
    icon: Clock,
    label: 'En attente',
  },
  a_venir: {
    color: 'bg-info/10 text-info border-info/20',
    icon: Clock,
    label: 'À venir',
  },
  en_retard: {
    color: 'bg-error/10 text-error border-error/20',
    icon: XCircle,
    label: 'En retard',
  },
  en_cours: {
    color: 'bg-info/10 text-info border-info/20',
    icon: AlertCircle,
    label: 'En cours',
  },
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.en_cours
  const Icon = config.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors',
        config.color,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  )
}

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  variation: number
  unit?: string
  icon: React.ReactNode
  sparklineData?: number[]
  className?: string
}

export function KPICard({
  title,
  value,
  variation,
  unit = '',
  icon,
  sparklineData,
  className,
}: KPICardProps) {
  const isPositive = variation >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(201, 168, 76, 0.15)' }}
      className={cn(
        'glass-card rounded-lg p-6 transition-all',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-semibold text-white">
            {typeof value === 'number' ? value.toLocaleString('fr-FR') : value}
            {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
          </p>
        </div>
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className={cn(
          'flex items-center gap-1 text-sm font-medium',
          isPositive ? 'text-success' : 'text-error'
        )}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{Math.abs(variation)}%</span>
        </div>
        
        {sparklineData && (
          <div className="h-8 w-24">
            <svg viewBox="0 0 100 40" className="w-full h-full">
              <polyline
                fill="none"
                stroke={isPositive ? '#48BB78' : '#F56565'}
                strokeWidth="2"
                points={sparklineData
                  .map((v, i) => `${(i / (sparklineData.length - 1)) * 100},${40 - (v / Math.max(...sparklineData)) * 35}`)
                  .join(' ')}
              />
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  )
}

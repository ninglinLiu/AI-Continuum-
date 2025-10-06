'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'cyan' | 'magenta' | 'green' | 'yellow'
  onClick?: () => void
}

export function GlassCard({ 
  children, 
  className, 
  glowColor = 'cyan',
  onClick 
}: GlassCardProps) {
  const glowClasses = {
    cyan: 'shadow-neon-cyan hover:shadow-neon-cyan',
    magenta: 'shadow-neon-magenta hover:shadow-neon-magenta',
    green: 'shadow-neon-green hover:shadow-neon-green',
    yellow: 'shadow-yellow-400 hover:shadow-yellow-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'backdrop-blur-md bg-glass-medium border border-white/20 rounded-xl p-6',
        'hover:bg-glass-light transition-all duration-300',
        glowClasses[glowColor],
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}

interface NeonButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  disabled?: boolean
}

export function NeonButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className,
  onClick,
  disabled = false
}: NeonButtonProps) {
  const baseClasses = 'font-orbitron font-medium transition-all duration-300 rounded-lg'
  
  const variantClasses = {
    primary: 'bg-neon-cyan text-dark-900 hover:bg-neon-cyan/80 shadow-neon-cyan',
    secondary: 'bg-neon-magenta text-white hover:bg-neon-magenta/80 shadow-neon-magenta',
    outline: 'border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-dark-900'
  }
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  )
}

interface GlowTextProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'cyan' | 'magenta' | 'green'
}

export function GlowText({ children, className, glowColor = 'cyan' }: GlowTextProps) {
  const glowClasses = {
    cyan: 'text-neon-cyan drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]',
    magenta: 'text-neon-magenta drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]',
    green: 'text-neon-green drop-shadow-[0_0_10px_rgba(0,255,0,0.5)]'
  }

  return (
    <span className={cn('font-orbitron font-bold', glowClasses[glowColor], className)}>
      {children}
    </span>
  )
}

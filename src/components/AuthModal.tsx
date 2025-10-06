'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GlassCard, NeonButton, GlowText } from '@/components/ui/glass-card'
import { Mail, Wallet, X } from 'lucide-react'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Mock authentication - in production, this would use Supabase Auth
    setTimeout(() => {
      setLoading(false)
      onClose()
    }, 1000)
  }

  const handleWalletAuth = () => {
    // Mock wallet authentication
    console.log('Wallet authentication clicked')
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md"
      >
        <GlassCard glowColor="cyan">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              <GlowText className="text-neon-cyan">
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </GlowText>
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Auth Mode Toggle */}
          <div className="flex space-x-2 mb-6">
            <NeonButton
              variant={authMode === 'signin' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setAuthMode('signin')}
              className="flex-1"
            >
              Sign In
            </NeonButton>
            <NeonButton
              variant={authMode === 'signup' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setAuthMode('signup')}
              className="flex-1"
            >
              Sign Up
            </NeonButton>
          </div>

          {/* Email Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-dark-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none"
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-dark-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-neon-cyan focus:outline-none"
                placeholder="Enter your password"
                required
              />
            </div>

            <NeonButton
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-dark-900 mr-2" />
                  {authMode === 'signin' ? 'Signing In...' : 'Signing Up...'}
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 mr-2" />
                  {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
                </>
              )}
            </NeonButton>
          </form>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-900 text-gray-400">Or continue with</span>
            </div>
          </div>

          {/* Wallet Auth */}
          <NeonButton
            variant="outline"
            onClick={handleWalletAuth}
            className="w-full"
          >
            <Wallet className="w-4 h-4 mr-2" />
            Connect Wallet
          </NeonButton>

          {/* Demo Note */}
          <div className="mt-6 p-3 bg-dark-800/30 rounded-lg border border-white/10">
            <p className="text-xs text-gray-400 text-center">
              <strong>Demo Mode:</strong> Authentication is mocked for demonstration purposes.
              In production, this would integrate with Supabase Auth and wallet providers.
            </p>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

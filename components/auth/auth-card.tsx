"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Mail, Wallet, AtSign } from "lucide-react"

interface AuthCardProps {
  isLoading: boolean
  email: string
  setEmail: (email: string) => void
  suiAddress: string
  setSuiAddress: (suiAddress: string) => void
  xHandle: string
  setXHandle: (xHandle: string) => void
  onSignUp: (e: React.FormEvent) => void
}

export function AuthCard({
  isLoading,
  email,
  setEmail,
  suiAddress,
  setSuiAddress,
  xHandle,
  setXHandle,
  onSignUp,
}: AuthCardProps) {
  const handleXRedirect = () => {
    window.open("https://x.com/SuiLatamOK", "_blank")
  }

  const handleSlushRedirect = () => {
    window.open("https://my.slush.app/Welcome", "_blank")
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl shadow-[0_0_25px_rgba(255,255,255,0.1)]">
        {/* Header with close button */}
        <div className="flex items-center justify-end mb-8">
          <button className="w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 hover:bg-black/40 transition-all duration-200 hover:scale-110 hover:rotate-90">
            <X className="w-5 h-5 text-white/80" />
          </button>
        </div>

        <h1 className="text-3xl font-normal text-white mb-8 transition-all duration-300">
          Regalitos 🎁
        </h1>

        <div className="relative overflow-hidden">
          <div>
            {/* Sign Up Form */}
            <form
              onSubmit={onSignUp}
              className="space-y-4"
            >
              {/* Email field */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 transition-colors duration-200" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl h-14 text-white placeholder:text-white/40 focus:border-white/30 focus:ring-0 pl-12 text-base transition-all duration-200 hover:bg-black/30 focus:bg-black/30"
                  placeholder="Enter your email"
                />
              </div>

              {/* SUI Address field */}
              <div className="relative">
                <Wallet className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 transition-colors duration-200" />
                <Input
                  type="text"
                  value={suiAddress}
                  onChange={(e) => setSuiAddress(e.target.value)}
                  className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl h-14 text-white placeholder:text-white/40 focus:border-white/30 focus:ring-0 pl-12 text-base transition-all duration-200 hover:bg-black/30 focus:bg-black/30"
                  placeholder="Enter your SUI address"
                />
              </div>

              {/* X @Handle field */}
              <div className="relative">
                <AtSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 transition-colors duration-200" />
                <Input
                  type="text"
                  value={xHandle}
                  onChange={(e) => setXHandle(e.target.value)}
                  className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl h-14 text-white placeholder:text-white/40 focus:border-white/30 focus:ring-0 pl-12 text-base transition-all duration-200 hover:bg-black/30 focus:bg-black/30"
                  placeholder="Enter your X @Handle"
                />
              </div>

              {/* Create account button */}
              <Button
                type="submit"
                className="w-full bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 text-white font-medium rounded-2xl h-14 mt-8 text-base transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? "Enviando..." : "enviar form"}
              </Button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center my-8">
          <div className="flex-1 h-px bg-white/10"></div>
          <span className="px-4 text-white/40 text-sm font-medium">
            OR CONTINUE WITH
          </span>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleXRedirect}
            className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl h-14 flex items-center justify-center hover:bg-black/30 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </button>
          <button
            onClick={handleSlushRedirect}
            className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-2xl h-14 flex items-center justify-center hover:bg-black/30 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <span className="text-white font-bold text-lg">Slush</span>
          </button>
        </div>

        <p className="text-center text-white/40 text-sm mt-8">
          Al enviar el formulario estaras participando por regalos de parte de la comunidad de sui latam
        </p>

        <div className="text-center mt-6 pt-4 border-t border-white/10">
          <p className="text-white/30 text-xs">
            designed and developed with <img src="/Asset 8sui.png" alt="Sui Latam" className="inline-block w-4 h-4 mx-1" /> by{" "}
            <span className="text-white/50">
              Sui LAtam
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Wallet, AtSign } from "lucide-react"

interface SignUpFormProps {
  onSubmit: (e: React.FormEvent) => void
  isLoading: boolean
}

export function SignUpForm({ onSubmit, isLoading }: SignUpFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-3">
        <Label htmlFor="signup-email" className="text-white font-medium flex items-center gap-2 text-base font-sans">
          <Mail className="w-4 h-4 text-[#8e8e93]" />
          Email
        </Label>
        <Input
          id="signup-email"
          type="email"
          placeholder="Enter your email"
          required
          className="bg-[#2c2c2e] border border-[#3a3a3c] text-white placeholder:text-[#8e8e93] focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 transition-all duration-200 rounded-2xl h-14 text-base font-sans"
        />
      </div>
      <div className="space-y-3">
        <Label htmlFor="sui-address" className="text-white font-medium flex items-center gap-2 text-base font-sans">
          <Wallet className="w-4 h-4 text-[#8e8e93]" />
          Dirección de $SUI
        </Label>
        <Input
          id="sui-address"
          type="text"
          placeholder="Enter your SUI address"
          required
          className="bg-[#2c2c2e] border border-[#3a3a3c] text-white placeholder:text-[#8e8e93] focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 transition-all duration-200 rounded-2xl h-14 text-base font-sans"
        />
      </div>
      <div className="space-y-3">
        <Label htmlFor="x-handle" className="text-white font-medium flex items-center gap-2 text-base font-sans">
          <AtSign className="w-4 h-4 text-[#8e8e93]" />
          X @Handle
        </Label>
        <Input
          id="x-handle"
          type="text"
          placeholder="Enter your X @Handle"
          required
          className="bg-[#2c2c2e] border border-[#3a3a3c] text-white placeholder:text-[#8e8e93] focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 transition-all duration-200 rounded-2xl h-14 text-base font-sans"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-[#007aff] hover:bg-[#0056cc] text-white font-medium transition-all duration-200 transform hover:scale-[1.01] shadow-lg rounded-2xl h-14 mt-8 text-base font-sans"
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating account...
          </div>
        ) : (
          "Create Account"
        )}
      </Button>
    </form>
  )
}
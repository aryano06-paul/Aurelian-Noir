import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, Settings, Fingerprint, Eye, EyeOff, Thermometer, Radio, Zap, 
  Lock, RefreshCw, KeyRound, Hammer, Shield, SlidersHorizontal, Power
} from 'lucide-react';
import { HardwareVault } from '../types';
import CinemaCard from './CinemaCard';

interface HardwareHubProps {
  vaults: HardwareVault[];
  onToggleLasers: (vaultId: string) => void;
  onModifyIntegrity: (vaultId: string, delta: number) => void;
  onToggleBiometrics: (vaultId: string) => void;
  onTriggerQuantumPulse: () => void;
}

export default function HardwareHub({
  vaults,
  onToggleLasers,
  onModifyIntegrity,
  onToggleBiometrics,
  onTriggerQuantumPulse
}: HardwareHubProps) {
  const [selectedVault, setSelectedVault] = useState<HardwareVault>(vaults[0]);
  const [isRotatingSeed, setIsRotatingSeed] = useState(false);
  const [rotatedMessage, setRotatedMessage] = useState('KEY LOCKED FOR SECURITY SYNC.');

  const handleRotateEncryptionSeed = () => {
    setIsRotatingSeed(true);
    setRotatedMessage('REFRESHING SECURE CHIP KEY...');
    setTimeout(() => {
      setIsRotatingSeed(false);
      setRotatedMessage('NEW ACCESS SEED GENERATED SUCCESSFULLY.');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Upper Header Control panel */}
      <div className="custom-glass p-5 rounded-lg relative overflow-hidden bg-zinc-950/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="font-mono text-[10px] text-zinc-500 tracking-wider">HARDWARE SENSORS & PHYSICAL CONTROL LAYER</span>
          <h2 className="font-display font-medium text-xl text-white tracking-wide">Physical Secure-Room Controllers</h2>
          <p className="font-mono text-[9px] text-gold tracking-widest uppercase mt-0.5">ACTIVE VAULT SUITES IN SWITZERLAND</p>
        </div>
        <button
          onClick={onTriggerQuantumPulse}
          className="bg-gold hover:bg-gold-bright text-noir-obsidian font-mono font-medium text-xs tracking-widest px-4 py-2.5 rounded cursor-pointer transition-all duration-300 hover:shadow-[0_0_12px_rgba(212,175,55,0.25)] flex items-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5" />
          RESET ENCRYPTED COILS
        </button>
      </div>

      {/* Grid: Interactive 3D Fob + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Physical Fob Visualizer */}
        <div className="lg:col-span-1">
          <CinemaCard delay={0.1} className="flex flex-col justify-between h-full bg-zinc-950/30">
            <div>
              <h3 className="font-display font-semibold text-white text-xs tracking-widest uppercase mb-4 text-center">
                SECURE ACCESS CONTROL KEY
              </h3>

              {/* High-fidelity vector SVG drawing of the hardware capsule */}
              <div className="w-full flex justify-center py-6">
                <svg viewBox="0 0 200 300" className="w-[140px] h-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  <defs>
                    <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2c2c2c" />
                      <stop offset="50%" stopColor="#121212" />
                      <stop offset="100%" stopColor="#080808" />
                    </linearGradient>
                    <linearGradient id="goldMelt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f2ca50" />
                      <stop offset="100%" stopColor="#9e7a15" />
                    </linearGradient>
                  </defs>
                  
                  {/* Outer Frame with Gold Trim */}
                  <path d="M 40 40 L 160 40 C 180 40, 180 80, 180 120 L 180 240 C 180 270, 140 280, 100 280 C 60 280, 20 270, 20 240 L 20 120 C 20 80, 20 40, 40 40 Z" fill="url(#metalGrad)" stroke="#3a3a3a" strokeWidth="2.5" />
                  
                  {/* Metallic Gold Ring Loop */}
                  <circle cx="100" cy="70" r="14" fill="none" stroke="url(#goldMelt)" strokeWidth="3" />
                  <path d="M 80 40 L 120 40" stroke="url(#goldMelt)" strokeWidth="4" />

                  {/* Fob Display Unit */}
                  <rect x="45" y="105" width="110" height="75" rx="4" fill="#0c0c0c" stroke="#222222" strokeWidth="1.5" />
                  
                  {/* LCD Display elements */}
                  <text x="55" y="125" fill="#D4AF37" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">STATUS: OK</text>
                  <text x="55" y="140" fill="#999" fontSize="7" fontFamily="JetBrains Mono">SIGNATURE SEED</text>
                  <text x="55" y="152" fill="#999" fontSize="7" fontFamily="JetBrains Mono">TEMP: {selectedVault.temp}°C</text>
                  <text x="55" y="165" fill="#22C55E" fontSize="9" fontFamily="JetBrains Mono" className="animate-pulse">● STABLE_</text>

                  {/* Fingerprint area */}
                  <rect x="75" y="200" width="50" height="50" rx="25" fill="#161616" stroke="url(#goldMelt)" strokeWidth="1.5" className="animate-pulse" />
                  <path d="M 85 220 Q 100 210, 115 220 M 82 228 Q 100 216, 118 228 M 85 236 Q 100 224, 115 236 M 90 243 Q 100 234, 110 243 M 95 248 Q 100 242, 105 248" fill="none" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>

              <div className="text-center">
                <span className="font-mono text-[9px] text-zinc-500 block uppercase">HARDWARE SYSTEM DESIGNATOR</span>
                <span className="font-display font-medium text-white text-md">SECURE VAULT KEY V3</span>
                <p className="font-mono text-[9px] text-gold mt-1 uppercase">SECURITY CONNECTION COMPLETE</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-noir-border/30">
              <button
                onClick={handleRotateEncryptionSeed}
                disabled={isRotatingSeed}
                className="w-full font-mono text-[10px] border border-gold/30 hover:border-gold hover:bg-gold/5 text-gold py-2.5 rounded cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRotatingSeed ? 'animate-spin' : ''}`} />
                ROTATE ACCESS SEEDS
              </button>
              <p className="font-mono text-[9px] text-zinc-500 text-center mt-2">
                {rotatedMessage}
              </p>
            </div>
          </CinemaCard>
        </div>

        {/* Central interactive grid for Vault Rooms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Vault Select Card */}
          <CinemaCard delay={0.2} className="bg-zinc-950/30">
            <div className="flex justify-between items-center mb-5 border-b border-noir-border/30 pb-3">
              <div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase">SELECT PHYSICAL VAULT ROOM</span>
                <h3 className="font-display font-semibold text-white text-sm">
                  {selectedVault.name} Analytics ({selectedVault.location})
                </h3>
              </div>
              <div className="flex gap-2">
                {vaults.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVault(v)}
                    className={`font-mono text-[9px] px-3 py-1.5 bg-noir-card rounded transition-all cursor-pointer border ${
                      selectedVault.id === v.id ? 'border-gold text-gold bg-gold/5' : 'border-noir-border text-zinc-400 hover:text-white'
                    }`}
                  >
                    {v.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Matrix details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Telemetry and Controls */}
              <div className="space-y-4">
                <div className="bg-zinc-950/80 border border-noir-border p-4 rounded flex items-center justify-between">
                  <div>
                    <span className="block font-mono text-[9px] text-zinc-500">THERMAL INDEX MONITOR</span>
                    <span className="block font-display font-medium text-lg text-white mt-0.5">{selectedVault.temp}°C</span>
                  </div>
                  <Thermometer className="w-5 h-5 text-gold" />
                </div>

                <div className="bg-zinc-950/80 border border-noir-border p-4 rounded flex items-center justify-between">
                  <div>
                    <span className="block font-mono text-[9px] text-zinc-500">SYSTEM SECURITY INTEGRITY</span>
                    <span className="block font-display font-medium text-lg text-white mt-0.5">{selectedVault.integrity}% SUCCESS</span>
                  </div>
                  <span className="text-zinc-500 flex items-center gap-1.5">
                    <button 
                      onClick={() => onModifyIntegrity(selectedVault.id, -5)}
                      className="px-2 py-1 text-red-500 border border-red-900/60 hover:bg-red-900/20 rounded cursor-pointer font-bold select-none text-sm leading-none"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => onModifyIntegrity(selectedVault.id, 5)}
                      className="px-2 py-1 text-emerald-500 border border-emerald-900/60 hover:bg-emerald-900/20 rounded cursor-pointer font-bold select-none text-sm leading-none"
                    >
                      +
                    </button>
                  </span>
                </div>

                <div className="bg-zinc-950/80 border border-noir-border p-4 rounded flex items-center justify-between">
                  <div>
                    <span className="block font-mono text-[9px] text-zinc-500">ROOM DOOR LOCK STATUS</span>
                    <span className="block font-mono text-[10px] font-bold text-zinc-300 mt-1 uppercase">
                      {selectedVault.lockStatus}
                    </span>
                  </div>
                  <Lock className="w-4 h-4 text-zinc-500" />
                </div>
              </div>

              {/* Security Matrix */}
              <div className="bg-zinc-950/80 border border-noir-border/80 p-5 rounded space-y-4 flex flex-col justify-between">
                <div>
                  <span className="block font-mono text-[10px] text-gold tracking-widest uppercase mb-3">SECURITY MATRIX</span>
                  
                  {/* Laser Intersect Fence Switch */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-display font-medium text-xs text-white uppercase">LASER BARRIER FENCE</h4>
                      <p className="font-mono text-[8px] text-zinc-500">Intruder fence surrounding gilded vaults.</p>
                    </div>
                    <button
                      onClick={() => onToggleLasers(selectedVault.id)}
                      className={`w-11 h-6 rounded-full transition-colors relative flex items-center shrink-0 cursor-pointer ${
                        selectedVault.lasers ? 'bg-gold' : 'bg-zinc-800'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-noir-obsidian absolute transition-transform custom-shadow ${
                        selectedVault.lasers ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  {/* Fingerprint gate door switch */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-medium text-xs text-white uppercase">BIOMETRIC GATE DOOR</h4>
                      <p className="font-mono text-[8px] text-zinc-500">Require fingerprint checks on heavy vault doors.</p>
                    </div>
                    <button
                      onClick={() => onToggleBiometrics(selectedVault.id)}
                      className={`w-11 h-6 rounded-full transition-colors relative flex items-center shrink-0 cursor-pointer ${
                        selectedVault.biometricStatus === 'ACTIVE' ? 'bg-gold' : 'bg-zinc-800'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-noir-obsidian absolute transition-transform custom-shadow ${
                        selectedVault.biometricStatus === 'ACTIVE' ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="border-t border-noir-border/30 pt-3">
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-gold" />
                    <span className="font-mono text-[9px] text-zinc-500">
                      SYSTEM STATUS: STABLE
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </CinemaCard>

          {/* Secure details layout */}
          <CinemaCard delay={0.3}>
            <h4 className="font-display font-semibold text-xs text-white mb-3 tracking-widest uppercase">
              PHYSICAL SECURITY ZONES
            </h4>
            <div className="grid grid-cols-4 gap-2 text-center text-zinc-500 font-mono text-[9px]">
              <div className="p-2 border border-noir-border/40 bg-zinc-950/60 rounded text-emerald-500">
                <span className="block text-zinc-500">ZONE A</span>
                <span className="block font-bold">SECURED</span>
              </div>
              <div className="p-2 border border-noir-border/40 bg-zinc-950/60 rounded text-emerald-500">
                <span className="block text-zinc-500">ZONE B</span>
                <span className="block font-bold">SECURED</span>
              </div>
              <div className="p-2 border border-noir-border/40 bg-zinc-950/60 rounded text-amber-500">
                <span className="block text-zinc-500">CORE C</span>
                <span className="block font-bold">BYPASS-R</span>
              </div>
              <div className="p-2 border border-noir-border/40 bg-zinc-950/60 rounded text-emerald-500">
                <span className="block text-zinc-500">ZONE D</span>
                <span className="block font-bold">SECURED</span>
              </div>
            </div>
          </CinemaCard>

        </div>

      </div>

    </div>
  );
}

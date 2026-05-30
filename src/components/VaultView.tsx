import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, ArrowUpRight, ArrowDownLeft, Lock, Unlock, Zap, Coins, Globe, Files, RefreshCw, Send,
  Sliders, Calendar, Key, ShieldAlert, Cpu, Database
} from 'lucide-react';
import { Asset, Transaction } from '../types';
import CinemaCard from './CinemaCard';
import { ShaderAnimation } from '@/components/ui/shader-animation';

interface VaultViewProps {
  assets: Asset[];
  transactions: Transaction[];
  onLockDownToggle: () => void;
  isLockedDown: boolean;
  onAuditStarted: () => void;
  onAssetTransfer: (assetId: string, amount: number, address: string) => void;
}

export default function VaultView({ 
  assets, 
  transactions, 
  onLockDownToggle, 
  isLockedDown, 
  onAuditStarted,
  onAssetTransfer
}: VaultViewProps) {
  const [selectedAsset, setSelectedAsset] = useState<Asset>(assets[0]);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transferAmount, setTransferAmount] = useState('');
  const [transferAddress, setTransferAddress] = useState('');
  const [transferProgress, setTransferProgress] = useState<'idle' | 'authorizing' | 'success'>('idle');
  
  // Custom interactive SVG chart state
  const [hoveredDataIndex, setHoveredDataIndex] = useState<number | null>(null);

  // Render a beautifully crafted dynamic area chart with customizable highlights
  const renderAreaChart = (history: number[]) => {
    const width = 600;
    const height = 180;
    const padding = 20;

    const minVal = Math.min(...history);
    const maxVal = Math.max(...history);
    const valRange = maxVal - minVal || 1;

    const points = history.map((val, idx) => {
      const x = padding + (idx / (history.length - 1)) * (width - padding * 2);
      const y = height - padding - ((val - minVal) / valRange) * (height - padding * 2);
      return { x, y, val };
    });

    const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    
    const areaPath = `
      ${linePath} 
      L ${points[points.length - 1].x} ${height - padding} 
      L ${points[0].x} ${height - padding} Z
    `;

    return (
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
          <defs>
            <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background grid indicators */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
            const y = padding + ratio * (height - padding * 2);
            return (
              <line 
                key={idx} 
                x1={padding} 
                y1={y} 
                x2={width - padding} 
                y2={y} 
                stroke="#1f1f1f" 
                strokeWidth="1" 
                strokeDasharray="4 4"
              />
            );
          })}

          <path d={areaPath} fill="url(#goldAreaGrad)" />

          <path 
            d={linePath} 
            fill="none" 
            stroke="#D4AF37" 
            strokeWidth="2.5" 
            filter="url(#glow)" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />

          {points.map((p, idx) => (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={hoveredDataIndex === idx ? '6' : '3.5'}
              className="transition-all duration-200 cursor-pointer"
              fill={hoveredDataIndex === idx ? '#F2CA50' : '#161616'}
              stroke="#D4AF37"
              strokeWidth="2"
              onMouseEnter={() => setHoveredDataIndex(idx)}
              onMouseLeave={() => setHoveredDataIndex(null)}
            />
          ))}
        </svg>

        {/* Dynamic value display bar */}
        <div className="absolute top-2 left-6 bg-zinc-950 border border-gold/15 rounded px-2.5 py-1 font-mono text-[9px]">
          <span className="text-zinc-500 uppercase mr-1.5">TIME SCALE:</span>
          <span className="text-white font-bold">24H PERFORMANCE</span>
          <span className="text-zinc-500 mx-1.5">|</span>
          <span className="text-zinc-500 uppercase mr-1.5">VALUE:</span>
          <span className="text-gold font-bold">
            {hoveredDataIndex !== null 
              ? `$${points[hoveredDataIndex].val.toLocaleString()}` 
              : `$${history[history.length - 1].toLocaleString()}`}
          </span>
        </div>
      </div>
    );
  };

  const calculateTotalVal = () => {
    return assets.reduce((acc, a) => acc + (a.amount * a.valueUSD), 0);
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || !transferAddress) return;
    
    setTransferProgress('authorizing');
    
    setTimeout(() => {
      onAssetTransfer(selectedAsset.id, parseFloat(transferAmount), transferAddress);
      setTransferProgress('success');
      setTimeout(() => {
        setTransferModalOpen(false);
        setTransferProgress('idle');
        setTransferAmount('');
        setTransferAddress('');
      }, 1500);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* High-End Swiss Gilded Sentinel Core Hero */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[200px] md:h-[240px] rounded-xl overflow-hidden border border-gold/25 shadow-[0_15px_35px_rgba(212,175,55,0.06)] bg-zinc-950 flex flex-col justify-center px-6 md:px-10"
      >
        {/* Full-bleed ambient black-gold shader background */}
        <div className="absolute inset-0 z-0 opacity-80 select-none pointer-events-none">
          <ShaderAnimation />
        </div>
        
        {/* Dark gold gradient mask overlaying the shader */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-1 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent z-1 pointer-events-none" />
        
        {/* Hero content */}
        <div className="relative z-10 max-w-xl space-y-1.5 pointer-events-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-gold/10 border border-gold/30 rounded font-mono text-[9px] text-gold font-bold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            SWISS SENTINEL ENGINE ONLINE
          </div>
          <h2 className="font-display font-medium text-2xl md:text-3xl text-white tracking-wider">
            AURELIAN NOIR APEX
          </h2>
          <p className="font-sans text-[11px] md:text-xs text-zinc-300 max-w-md leading-relaxed">
            Secured Swiss boutique physical reserves & premium multi-signature node licenses. Real-time Swiss financial system telemetry activated.
          </p>
        </div>
        
        {/* Bottom edge glowing gold line accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      </motion.div>

      {/* Alert Banner */}
      <AnimatePresence>
        {isLockedDown && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-red-950/20 border border-red-900/40 p-4 rounded flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-red-900/20 border border-red-500 flex items-center justify-center text-red-500">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-sm">VAULT LOCKDOWN STATUS: ACTIVE</h3>
                <p className="font-mono text-[10px] text-zinc-400">Zurich security suites are fully sealed off. No transfers can be executed.</p>
              </div>
            </div>
            <button 
              onClick={onLockDownToggle}
              className="font-mono text-[10px] border border-red-500/40 text-red-400 hover:text-white hover:bg-red-500 hover:border-red-500 px-3 py-1.5 rounded cursor-pointer transition-colors duration-200"
            >
              DEACTIVATE SAFETY LOCK
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Grid: Statistics & Active Chart wrapped in CinemaCards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total stats */}
        <div className="lg:col-span-1 flex flex-col justify-between gap-4">
          
          <CinemaCard delay={0.1} className="flex flex-col justify-between h-full bg-zinc-950/30">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-mono text-[10px] text-zinc-500 tracking-wider">TOTAL LEDGER CAPITAL</span>
                <Coins className="w-4 h-4 text-gold/60" />
              </div>
              <h2 className="font-display font-medium text-3xl tracking-tight text-white mb-1">
                ${calculateTotalVal().toLocaleString()}
              </h2>
              <div className="flex items-center gap-1">
                <span className="font-mono text-[10px] text-gold font-bold">AUDITED PHYSICAL INVENTORY</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-noir-border/30 flex justify-between items-center gap-4">
              <div className="flex -space-x-1.5 overflow-hidden">
                <span className="w-5 h-5 rounded-full border border-zinc-950 bg-zinc-900 flex items-center justify-center font-mono text-[8px] text-zinc-400">CH</span>
                <span className="w-5 h-5 rounded-full border border-zinc-950 bg-zinc-900 flex items-center justify-center font-mono text-[8px] text-zinc-400">UK</span>
                <span className="w-5 h-5 rounded-full border border-zinc-950 bg-zinc-900 flex items-center justify-center font-mono text-[8px] text-zinc-400">JP</span>
              </div>
              <button 
                onClick={onAuditStarted}
                className="font-mono text-[9px] border border-gold/30 hover:border-gold text-gold hover:bg-gold/5 px-2.5 py-1.5 rounded cursor-pointer transition-all duration-300 flex items-center gap-1"
              >
                <Cpu className="w-3 h-3" />
                VERIFY PHYSICAL INVENTORY
              </button>
            </div>
          </CinemaCard>

          {/* Quick Metrics Multiplier */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-noir-card border border-noir-border p-4 rounded-lg">
              <span className="block font-mono text-[9px] text-zinc-500 mb-1">SOVEREIGN OUNCE RESERVE</span>
              <span className="block font-display font-bold text-lg text-white">4,124.8 OZ</span>
              <span className="font-mono text-[8px] text-gold font-semibold tracking-wider">SECURED IN ZURICH</span>
            </div>
            <div className="bg-noir-card border border-noir-border p-4 rounded-lg">
              <span className="block font-mono text-[9px] text-zinc-500 mb-1">KEY SIGNATURE STATUS</span>
              <span className="block font-display font-bold text-lg text-white">2 OF 3</span>
              <span className="font-mono text-[8px] text-zinc-400 font-semibold tracking-wider">MULTISIG COMPLIANT</span>
            </div>
          </div>
        </div>

        {/* Performance chart wrapped in CinemaCard */}
        <CinemaCard delay={0.2} className="lg:col-span-2 bg-zinc-950/30">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="font-mono text-[10px] text-zinc-500 tracking-wider">ASSET VALUE HISTORY</span>
              <h3 className="font-display font-semibold text-white text-md tracking-wide">
                {selectedAsset.name} Value (USD)
              </h3>
            </div>
            <div className="flex gap-2">
              <div className="px-2.5 py-1 bg-gold/10 border border-gold/30 rounded text-gold font-mono text-[9px] font-bold">
                ${selectedAsset.valueUSD.toLocaleString()} USD
              </div>
            </div>
          </div>

          {renderAreaChart(selectedAsset.perfHistory)}

          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {assets.map((asset) => (
              <button
                key={asset.id}
                onClick={() => setSelectedAsset(asset)}
                className={`px-3 py-2 rounded text-left border shrink-0 transition-all duration-200 cursor-pointer ${
                  selectedAsset.id === asset.id
                    ? 'border-gold bg-gold/5 text-white'
                    : 'border-noir-border bg-noir-card/60 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                <div className="font-mono text-[8px] text-zinc-500 uppercase">{asset.type.replace('_', ' ')}</div>
                <div className="font-display font-medium text-xs text-white">{asset.name}</div>
              </button>
            ))}
          </div>
        </CinemaCard>

      </div>

      {/* Grid: Assets Inventory Ledger & action modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Ledger Inventory */}
        <CinemaCard delay={0.3} className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display font-semibold text-white text-sm tracking-widest uppercase">
              DEPOSITED PHYSICAL ASSET INVENTORY ({assets.length})
            </h3>
            <span className="font-mono text-[9px] text-gold animate-pulse">● SECURED DIRECT CHIP REPORT</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full font-mono text-[11px] text-zinc-400">
              <thead>
                <tr className="border-b border-noir-border text-zinc-500 text-left">
                  <th className="pb-2 font-medium tracking-wider">ASSET NAME</th>
                  <th className="pb-2 font-medium tracking-wider">VOLUME</th>
                  <th className="pb-2 font-medium tracking-wider">UNIT VALUE</th>
                  <th className="pb-2 font-medium tracking-wider">VAULT SECURE</th>
                  <th className="pb-2 font-medium tracking-wider text-right">SECURITY</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr 
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className={`border-b border-noir-border/30 hover:bg-gold/2 transition-all duration-150 cursor-pointer ${
                      selectedAsset.id === asset.id ? 'bg-gold/5' : ''
                    }`}
                  >
                    <td className="py-3 font-semibold text-white animate-fade-in">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          asset.status === 'SECURE' ? 'bg-emerald-500' : 'bg-gold animate-pulse'
                        }`} />
                        <div>
                          <div>{asset.name}</div>
                          <div className="text-[9px] text-zinc-500 uppercase">{asset.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-white">
                      {asset.amount.toLocaleString()} <span className="text-zinc-500 text-[10px]">{asset.unit}</span>
                    </td>
                    <td className="py-3 text-gold text-right pr-4">
                      ${asset.valueUSD.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                        asset.status === 'SECURE' ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/20' :
                        'bg-zinc-900 text-gold border border-gold/30'
                      }`}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <span className="text-[10px] font-bold text-zinc-300 tracking-wider">
                        [{asset.securityLevel}]
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CinemaCard>

        {/* Action Controls */}
        <CinemaCard delay={0.4} className="lg:col-span-1 flex flex-col justify-between h-full">
          <div>
            <h3 className="font-display font-semibold text-white text-md tracking-wider mb-2">SECURE ACTION CENTER</h3>
            <p className="font-sans text-xs text-zinc-400 mb-6 leading-relaxed">
              Relocating assets can be initiated to another Swiss high-security suite immediately. Secure confirmation verifies the request with physical hardware keys.
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setTransferModalOpen(true)}
                disabled={isLockedDown}
                className="w-full bg-gold hover:bg-gold-bright disabled:opacity-30 disabled:hover:shadow-none text-noir-obsidian font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_10px_rgba(212,175,55,0.25)]"
              >
                <Send className="w-3.5 h-3.5" />
                INITIATE VAULT TRANSIT
              </button>
              
              <button
                onClick={onLockDownToggle}
                className={`w-full font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300 border ${
                  isLockedDown
                    ? 'border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-400'
                    : 'border-red-500/40 hover:bg-red-500/10 text-red-400'
                }`}
              >
                {isLockedDown ? 'DEACTIVATE SECURITY LOCK' : 'ENGAGE INTENSE LOCKDOWN'}
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-noir-border/30 pt-4 flex gap-3 items-center">
            <Database className="w-7 h-7 text-gold/50 shrink-0" />
            <div>
              <h4 className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase">ZURICH HARDWARE CORE</h4>
              <p className="font-sans text-[10px] text-zinc-400">Vault systems are monitored locally here in Switzerland to prevent internet bypass attempts.</p>
            </div>
          </div>
        </CinemaCard>

      </div>

      {/* Vault Transfer Modal */}
      <AnimatePresence>
        {transferModalOpen && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-noir-card border border-gold/30 rounded-lg p-6 max-w-md w-full relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-display font-medium text-white text-lg">Aurelian Vault Relocation</h3>
                  <p className="font-mono text-[9px] text-gold tracking-widest uppercase">CRYPTOGRAPHIC TRANSFER PROCESS</p>
                </div>
                <button 
                  onClick={() => setTransferModalOpen(false)}
                  className="text-zinc-550 hover:text-white font-mono text-xs cursor-pointer"
                >
                  [CLOSE]
                </button>
              </div>

              {transferProgress === 'idle' && (
                <form onSubmit={handleTransferSubmit} className="space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] text-zinc-500 tracking-wider mb-1.5 uppercase">
                      SELECTED ASSET RELOCATION TYPE
                    </label>
                    <div className="bg-zinc-950 border border-noir-border p-3 rounded text-xs text-white">
                      {selectedAsset.name} ({selectedAsset.amount.toLocaleString()} {selectedAsset.unit} Available)
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-zinc-500 tracking-wider mb-1.5 uppercase">
                      VOLUME AMOUNT UNTIL LIQUID ({selectedAsset.unit})
                    </label>
                    <input
                      required
                      type="number"
                      max={selectedAsset.amount}
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="e.g. 100"
                      className="w-full bg-zinc-950 border border-noir-border focus:border-gold rounded p-3 text-sm text-white font-mono placeholder:text-zinc-700 outline-none transition-all duration-150"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-zinc-500 tracking-wider mb-1.5 uppercase">
                      TARGET HARDWARE VAULT STORAGE DEPOSIT BLOCK
                    </label>
                    <input
                      required
                      type="text"
                      value={transferAddress}
                      onChange={(e) => setTransferAddress(e.target.value)}
                      placeholder="e.g. Zurich Room 14 [Master Suite 12]"
                      className="w-full bg-zinc-950 border border-noir-border focus:border-gold rounded p-3 text-sm text-white font-mono placeholder:text-zinc-700 outline-none transition-all duration-150"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-bright text-noir-obsidian font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300"
                  >
                    VERIFY & SECURELY SIGN TRANSFER
                  </button>
                </form>
              )}

              {transferProgress === 'authorizing' && (
                <div className="py-8 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-gold border-t-transparent animate-spin" />
                  <p className="font-mono text-center text-xs text-gold animate-pulse">
                    VERIFYING LOCK SECURE COMPLIANCE...
                  </p>
                </div>
              )}

              {transferProgress === 'success' && (
                <div className="py-8 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-900/10 border border-emerald-500 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <p className="font-mono text-center text-xs text-emerald-400 font-bold">
                    TRANSFER COMPLETED. ASSET DISPATCH ROUTED.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, ShieldCheck, Key, LogOut, Cpu, Database, Server, Lock, Unlock, 
  Terminal, Radio, User, Coins, Sliders, Settings, HelpCircle, Activity, Info, X 
} from 'lucide-react';

import { Asset, Transaction, SecretKey, HardwareVault, TerminalLog } from './types';
import TerminalGate from './components/TerminalGate';
import VaultView from './components/VaultView';
import HardwareHub from './components/HardwareHub';
import DeveloperConsole from './components/DeveloperConsole';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'vault' | 'hardware' | 'dev'>('vault');
  const [isLockedDown, setIsLockedDown] = useState(false);
  const [currentTime, setCurrentTime] = useState('12:04:57Z');

  // Custom premium Toast Notification State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warn' | 'error' | null }>({
    message: '',
    type: null
  });

  const triggerToast = (message: string, type: 'success' | 'info' | 'warn' | 'error' = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast({ message: '', type: null });
  };

  // Auto-dismiss toast
  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => {
        closeToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.message]);

  // Live Clock Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toISOString().split('T')[1].slice(0, 8) + 'Z');
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simplified and prestigious Swiss asset list
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: 'sov-key-01',
      name: 'Boutique Node Signature Key 01',
      type: 'sovereign_key',
      amount: 1,
      unit: 'KEY',
      valueUSD: 1850000,
      securityLevel: 'MAXIMUM',
      location: 'ZURICH CELL 12',
      status: 'SECURE',
      perfHistory: [1780000, 1810000, 1795000, 1840000, 1835000, 1850000]
    },
    {
      id: 'prestige-gold-ch',
      name: 'Physical Fine Gold Reserves',
      type: 'prestige_metal',
      amount: 4124.8,
      unit: 'T-OZ',
      valueUSD: 2420,
      securityLevel: 'AIRGAPPED',
      location: 'ZURICH SAFE-ROOM B',
      status: 'SECURE',
      perfHistory: [2380, 2395, 2410, 2405, 2415, 2420]
    },
    {
      id: 'crypto-eth-anchor',
      name: 'Secured Treasury Liquidity x091',
      type: 'cryptographic',
      amount: 480,
      unit: 'ETH',
      valueUSD: 3120,
      securityLevel: 'HIGH',
      location: 'GENEVA COLD CRYPT',
      status: 'SECURE',
      perfHistory: [2950, 3010, 3080, 3050, 3100, 3120]
    },
    {
      id: 'node-lic-titanium',
      name: 'Redundant Hardware Server Nodes',
      type: 'node_license',
      amount: 12,
      unit: 'NODES',
      valueUSD: 115000,
      securityLevel: 'HIGH',
      location: 'ZURICH CHAMBER A2',
      status: 'SECURE',
      perfHistory: [115000, 115000, 115000, 115000, 115000, 115000]
    }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx-0091',
      timestamp: '12:01:22',
      assetName: 'Boutique Node Signature Key 01',
      type: 'LOCK',
      amount: '1 KEY',
      nodeSignature: '0x9924..FFAE',
      status: 'CONFIRMED'
    },
    {
      id: 'tx-0090',
      timestamp: '11:45:00',
      assetName: 'Physical Fine Gold Reserves',
      type: 'AUDIT',
      amount: '4,124.8 T-OZ',
      nodeSignature: '0x7C1A..881B',
      status: 'CONFIRMED'
    },
    {
      id: 'tx-0089',
      timestamp: '10:12:44',
      assetName: 'Secured Treasury Liquidity x091',
      type: 'DEPOSIT',
      amount: '50 ETH',
      nodeSignature: '0x22F4..5E91',
      status: 'CONFIRMED'
    }
  ]);

  const [keys, setKeys] = useState<SecretKey[]>([
    {
      id: 'key-dev-live',
      name: 'Main Zurich Vault Relocation Pipeline',
      keyPreview: 'aur_live_4a1fcbe87910ff9c0119',
      createdAt: '2026-05-15',
      lastUsed: '12:04:15',
      status: 'ACTIVE',
      rateLimit: 'UNLIMITED'
    },
    {
      id: 'key-audit-sandbox',
      name: 'Geneva Cold Crypt Security Observer',
      keyPreview: 'aur_sb_09c311dfab455110dfae',
      createdAt: '2026-05-28',
      lastUsed: 'Yesterday',
      status: 'ACTIVE',
      rateLimit: '100/sec'
    }
  ]);

  const [vaults, setVaults] = useState<HardwareVault[]>([
    {
      id: 'ZH-01',
      name: 'Zurich Secure Base 01',
      location: 'SWITZERLAND ZONE D',
      temp: 14.2,
      integrity: 100,
      lockStatus: 'SECURED',
      biometricStatus: 'ACTIVE',
      lasers: true
    },
    {
      id: 'GV-02',
      name: 'Geneva Cryonic Vault 02',
      location: 'SWITZERLAND ZONE C',
      temp: -4.8,
      integrity: 98,
      lockStatus: 'SECURED',
      biometricStatus: 'STANDBY',
      lasers: false
    }
  ]);

  const handleCreateKey = (name: string, rateLimit: string) => {
    const hex = '0123456789abcdef';
    let randomHex = '';
    for (let i = 0; i < 20; i++) {
      randomHex += hex[Math.floor(Math.random() * 16)];
    }
    const newKey: SecretKey = {
      id: `key-gen-${Date.now().toString().slice(-4)}`,
      name,
      keyPreview: `aur_gen_${randomHex}`,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: 'Never',
      status: 'ACTIVE',
      rateLimit
    };
    setKeys(prev => [newKey, ...prev]);
    triggerToast('Secure API key generated successfully.', 'success');
  };

  const handleRevokeKey = (id: string) => {
    setKeys(prev => prev.filter(k => k.id !== id));
    triggerToast('API access key was safely revoked.', 'warn');
  };

  const handleLockDownToggle = () => {
    setIsLockedDown(prev => {
      const next = !prev;
      if (next) {
        triggerToast('Vault safety lock engaged. Zurich physical rooms are sealed.', 'error');
      } else {
        triggerToast('Vault safety lock deactivated. Dispatch pipelines restored.', 'success');
      }
      return next;
    });
  };

  const handleTriggerQuantumPulse = () => {
    triggerToast('Vault key rotation completed successfully.', 'success');
  };

  const handleToggleLasers = (vaultId: string) => {
    setVaults(prev => prev.map(v => v.id === vaultId ? { ...v, lasers: !v.lasers } : v));
    const target = vaults.find(v => v.id === vaultId);
    if (target) {
      triggerToast(`Laser fence barrier updated for suite ${vaultId}.`, 'info');
    }
  };

  const handleModifyIntegrity = (vaultId: string, delta: number) => {
    setVaults(prev => prev.map(v => {
      if (v.id === vaultId) {
        const newVal = Math.min(100, Math.max(0, v.integrity + delta));
        return { ...v, integrity: newVal };
      }
      return v;
    }));
  };

  const handleToggleBiometrics = (vaultId: string) => {
    setVaults(prev => prev.map(v => v.id === vaultId ? {
      ...v,
      biometricStatus: v.biometricStatus === 'ACTIVE' ? 'STANDBY' : 'ACTIVE'
    } : v));
    triggerToast(`Biometric gate status adjusted for suite ${vaultId}.`, 'info');
  };

  const handleAssetTransfer = (assetId: string, amount: number, address: string) => {
    const asset = assets.find(a => a.id === assetId);
    if (!asset) return;

    setAssets(prev => prev.map(a => a.id === assetId ? { ...a, amount: a.amount - amount } : a));

    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    const newTx: Transaction = {
      id: `tx-${Date.now().toString().slice(-4)}`,
      timestamp: timeStr,
      assetName: asset.name,
      type: 'TRANSIT',
      amount: `${amount} ${asset.unit}`,
      nodeSignature: address.slice(0, 10).toUpperCase(),
      status: 'CONFIRMED'
    };
    setTransactions(prev => [newTx, ...prev]);
    triggerToast(`Sovereign relocate of ${amount} ${asset.unit} successfully registered.`, 'success');
  };

  const startPhysicalAudit = () => {
    triggerToast('Physical asset inventory audit passed. All physical reserves fully confirmed.', 'success');
  };

  return (
    <div className="bg-noir-obsidian min-h-screen text-noir-gray selection:bg-gold selection:text-noir-obsidian flex flex-col justify-between">
      
      {/* Toast Notification HUD */}
      <AnimatePresence>
        {toast.message && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-55 max-w-sm w-full bg-zinc-950 border border-gold/40 rounded-lg p-4 shadow-[0_15px_30px_rgba(0,0,0,0.9)] flex items-start gap-3"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              toast.type === 'success' ? 'bg-emerald-950/45 text-emerald-400 border border-emerald-500/20' :
              toast.type === 'error' ? 'bg-red-950/45 text-red-400 border border-red-500/20' :
              toast.type === 'warn' ? 'bg-amber-955/45 text-amber-400 border border-amber-500/20' :
              'bg-zinc-900 text-gold-bright border border-gold/20'
            }`}>
              {toast.type === 'success' ? <ShieldCheck className="w-4 h-4" /> : <Info className="w-4 h-4" />}
            </div>
            <div className="flex-grow">
              <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">SYSTEM EVENT WARNING</span>
              <p className="font-sans text-xs text-white font-medium pr-4 mt-0.5 leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button 
              onClick={closeToast}
              className="text-zinc-500 hover:text-white cursor-pointer transition-colors duration-150 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div
            key="terminal-gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-grow flex flex-col"
          >
            <TerminalGate onAccessGranted={() => {
              setIsAuthenticated(true);
              triggerToast('Vault protocol authentication validated successfully.', 'success');
            }} />
          </motion.div>
        ) : (
          <motion.div
            key="inner-cockpit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col min-h-screen justify-between"
          >
            {/* Top Navigation Frame */}
            <div className="bg-noir-card border-b border-noir-border/80 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded border border-gold flex items-center justify-center bg-zinc-950/40 shrink-0">
                  <span className="text-gold font-display font-bold text-lg">A</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-medium text-white text-md tracking-wider">AURELIAN NOIR APEX</h1>
                    <span className="px-2 py-0.5 bg-gold/10 border border-gold/30 rounded font-mono text-[9px] text-gold font-bold uppercase">SWISS SUITE</span>
                  </div>
                  <p className="font-mono text-[10px] text-zinc-500 mt-0.5">EXCLUSIVE DEPLOYED SECURE-ROOM CLIENT COCKPIT</p>
                </div>
              </div>

              {/* Center status bar details */}
              <div className="hidden lg:flex gap-6 text-left border-l border-zinc-800 pl-6">
                <div>
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase">TIME PRESET</span>
                  <span className="block font-mono text-[11px] font-bold text-white tracking-widest">{currentTime}</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase">SYS STRENGTH</span>
                  <span className="block font-display font-medium text-[11px] text-emerald-500 font-bold">99.8% INTEGRITY</span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase">NODE ATTESTATION</span>
                  <span className="block font-mono text-[11px] text-zinc-300 font-bold">SWITZERLAND SECURE</span>
                </div>
              </div>

              {/* Right Profile Actions */}
              <div className="flex items-center gap-3 justify-end">
                <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 border border-zinc-800 rounded font-mono text-[10px]">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span className="text-zinc-300 truncate max-w-[120px] md:max-w-none">client@aurelian.ch</span>
                </div>
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    triggerToast('Authentication retracted successfully. Vault lock engaged.', 'warn');
                  }}
                  className="p-2 border border-noir-border hover:bg-gold/5 hover:border-gold/40 text-gold hover:text-white rounded transition-colors duration-200 cursor-pointer"
                  title="Logout / Retract Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core workspace content */}
            <main className="max-w-[1440px] w-full mx-auto p-6 md:p-8 flex-grow">
              <AnimatePresence mode="wait">
                {activeTab === 'vault' && (
                  <motion.div
                    key="vault"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <VaultView
                      assets={assets}
                      transactions={transactions}
                      isLockedDown={isLockedDown}
                      onLockDownToggle={handleLockDownToggle}
                      onAuditStarted={startPhysicalAudit}
                      onAssetTransfer={handleAssetTransfer}
                    />
                  </motion.div>
                )}

                {activeTab === 'hardware' && (
                  <motion.div
                    key="hardware"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <HardwareHub
                      vaults={vaults}
                      onToggleLasers={handleToggleLasers}
                      onModifyIntegrity={handleModifyIntegrity}
                      onToggleBiometrics={handleToggleBiometrics}
                      onTriggerQuantumPulse={handleTriggerQuantumPulse}
                    />
                  </motion.div>
                )}

                {activeTab === 'dev' && (
                  <motion.div
                    key="dev"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.45 }}
                  >
                    <DeveloperConsole
                      keys={keys}
                      onGenerateKey={handleCreateKey}
                      onRevokeKey={handleRevokeKey}
                    />
                  </motion.div>
                )}


              </AnimatePresence>
            </main>

            {/* Sticky HUD Nav Deck */}
            <footer className="sticky bottom-6 flex justify-center pb-2 z-40 select-none">
              <div className="custom-glass px-6 py-3.5 rounded-xl border border-gold/20 flex items-center gap-6 shadow-[0_10px_35px_rgba(0,0,0,0.85)] bg-zinc-950/80">
                <button
                  onClick={() => setActiveTab('vault')}
                  className={`flex items-center gap-2 font-mono text-[10px] py-1.5 px-3.5 rounded relative cursor-pointer tracking-wider ${
                    activeTab === 'vault' ? 'text-noir-obsidian font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {activeTab === 'vault' && (
                    <motion.div 
                      layoutId="activeDockIndicator"
                      className="absolute inset-0 bg-gold rounded -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <Coins className="w-3.5 h-3.5" />
                  <span>VAULT RESERVES</span>
                </button>

                <button
                  onClick={() => setActiveTab('hardware')}
                  className={`flex items-center gap-2 font-mono text-[10px] py-1.5 px-3.5 rounded relative cursor-pointer tracking-wider ${
                    activeTab === 'hardware' ? 'text-noir-obsidian font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {activeTab === 'hardware' && (
                    <motion.div 
                      layoutId="activeDockIndicator"
                      className="absolute inset-0 bg-gold rounded -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <Cpu className="w-3.5 h-3.5" />
                  <span>HARDWARE HUB</span>
                </button>

                <button
                  onClick={() => setActiveTab('dev')}
                  className={`flex items-center gap-2 font-mono text-[10px] py-1.5 px-3.5 rounded relative cursor-pointer tracking-wider ${
                    activeTab === 'dev' ? 'text-noir-obsidian font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {activeTab === 'dev' && (
                    <motion.div 
                      layoutId="activeDockIndicator"
                      className="absolute inset-0 bg-gold rounded -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <Terminal className="w-3.5 h-3.5" />
                  <span>KEYS MANAGER</span>
                </button>



                <div className="w-px h-6 bg-zinc-800" />

                <button
                  onClick={handleLockDownToggle}
                  className={`p-1.5 rounded border transition-all cursor-pointer ${
                    isLockedDown 
                      ? 'border-red-500 bg-red-950/30 text-white animate-pulse' 
                      : 'border-noir-border text-zinc-550 hover:text-red-400 hover:border-red-500/40'
                  }`}
                  title="Force Core Rooms Isolation"
                >
                  <ShieldAlert className="w-4 h-4" />
                </button>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

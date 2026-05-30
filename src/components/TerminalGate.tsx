import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Key, AlertTriangle, Fingerprint, Lock, ShieldAlert } from 'lucide-react';
import { TerminalLog } from '../types';
import { ShaderAnimation } from '@/components/ui/shader-animation';

interface TerminalGateProps {
  onAccessGranted: () => void;
}

export default function TerminalGate({ onAccessGranted }: TerminalGateProps) {
  const [passphrase, setPassphrase] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [statusMessage, setStatusMessage] = useState('SYSTEM SECURED. SUBMIT MASTER ACCESS KEY.');
  const [fingerprintScanning, setFingerprintScanning] = useState(false);

  // 3D perspective mouse tilt state
  const loginCardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const [logs, setLogs] = useState<TerminalLog[]>([
    { id: '1', timestamp: '12:04:02', message: 'Aurelian Secure Vault system active', type: 'info' },
    { id: '2', timestamp: '12:04:03', message: 'Secure line established to Switzerland Vault Suite 12', type: 'success' },
    { id: '3', timestamp: '12:04:05', message: 'Failsafe lock status checks [PASSED]', type: 'info' },
    { id: '4', timestamp: '12:04:57', message: 'User interface initialized securely on local terminal', type: 'info' },
  ]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!loginCardRef.current) return;
    const rect = loginCardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Smooth angle calculations
    const rY = (mouseX / (width / 2)) * 10;
    const rX = -(mouseY / (height / 2)) * 10;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  useEffect(() => {
    const messages = [
      { msg: 'Cryptographic security scan: STATUS SECURE', type: 'success' as const },
      { msg: 'System check: Airgap buffers fully armed', type: 'info' as const },
      { msg: 'Zurich Vault Room 12 online and status synchronized', type: 'success' as const },
      { msg: 'Connection encrypted with TLS 1.3 protocol', type: 'info' as const },
    ];

    const timer = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      
      setLogs((prev) => [
        ...prev.slice(-4),
        {
          id: now.getTime().toString(),
          timestamp: timeStr,
          message: randomMsg.msg,
          type: randomMsg.type,
        }
      ]);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleManualAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passphrase.trim()) {
      setStatusMessage('ERROR: ACCESS PASSWORD REQUIRED TO UNLOCK VAULT.');
      return;
    }

    setIsDecrypting(true);
    setStatusMessage('VERIFYING ACCESS PASSWORD WITH SECURE GATE...');
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 15;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setScanProgress(100);
        setTimeout(() => {
          if (passphrase.toLowerCase() === 'gold' || passphrase.trim().length >= 4) {
            setStatusMessage('SECURITY MATCH CONFIRMED. DECRYPTING STORAGE LEDGER.');
            setTimeout(() => {
              onAccessGranted();
            }, 800);
          } else {
            setIsDecrypting(false);
            setScanProgress(0);
            setErrorCount(prev => prev + 1);
            setStatusMessage('INVALID ACCESS CODE. PLEASE CHECK SIGNATURE AND RETRY.');
          }
        }, 500);
      } else {
        setScanProgress(currentProgress);
      }
    }, 120);
  };

  const startBiometricScan = () => {
    setFingerprintScanning(true);
    setStatusMessage('READING BIOMETRIC THUMBPRINT RECORD...');
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setScanProgress(100);
        setTimeout(() => {
          setFingerprintScanning(false);
          setScanProgress(0);
          setStatusMessage('THUMBPRINT MATCHED. ACCESS TO COCKPIT GRANTED.');
          setTimeout(() => {
            onAccessGranted();
          }, 800);
        }, 550);
      } else {
        setScanProgress(currentProgress);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen cyber-grid bg-noir-obsidian text-noir-gray flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
      
      {/* Background elegant golden shader animation instead of static spots */}
      <div className="absolute inset-0 z-0 opacity-45 pointer-events-none select-none">
        <ShaderAnimation />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-noir-obsidian/70 to-noir-obsidian z-0 pointer-events-none" />

      {/* Elegant Header */}
      <header className="flex justify-between items-center z-10 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded border border-gold/30 flex items-center justify-center bg-noir-card">
            <span className="text-gold font-display font-medium text-lg">A</span>
          </div>
          <div>
            <h1 className="font-display font-semibold text-white tracking-widest text-xs">AURELIAN SECURE COCKPIT</h1>
            <p className="font-mono text-[9px] text-zinc-500 tracking-wider">SWISS BOUTIQUE VAULT // ACTIVE ENCRYPTION</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-zinc-950 border border-noir-border rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="font-mono text-[9px] text-gold tracking-widest">SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Cinematic 3D Tilting Card */}
      <main className="max-w-md w-full mx-auto my-auto z-10">
        <motion.div
          ref={loginCardRef}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            transformStyle: 'preserve-3d',
            transform: isHovered 
              ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
              : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
            transition: isHovered ? 'none' : 'transform 0.5s ease-out',
          }}
          className={`custom-glass p-8 rounded-lg relative overflow-hidden transition-all duration-300 ${
            isHovered ? 'border-gold shadow-[0_15px_40px_rgba(212,175,55,0.15)] bg-zinc-900/60' : 'border-gold/20 bg-zinc-950/40'
          }`}
        >
          {/* Accent corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/40" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/40" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/40" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/40" />

          {/* Secure lock icon & dynamic scanning layer */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center bg-zinc-950/80 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {fingerprintScanning ? (
                    <motion.div
                      key="scanning"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="text-gold"
                    >
                      <Fingerprint className="w-8 h-8 animate-pulse text-gold" />
                    </motion.div>
                  ) : isDecrypting ? (
                    <motion.div
                      key="decrypting"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="text-gold"
                    >
                      <ShieldAlert className="w-8 h-8 text-gold animate-spin" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="text-gold/80"
                    >
                      <Lock className="w-7 h-7" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Laser Sweep Slider */}
                {(fingerprintScanning || isDecrypting) && (
                  <motion.div 
                    initial={{ top: '0%' }}
                    animate={{ top: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    className="absolute left-0 w-full h-[1.5px] bg-gold-bright shadow-[0_0_8px_#D4AF37]"
                  />
                )}
              </div>
              <div className="absolute -inset-1 rounded-full border border-gold/10 pointer-events-none" />
            </div>

            <h2 className="font-display font-semibold text-xl text-white tracking-wide mb-1">Aurelian Ledger Vault</h2>
            <p className="font-mono text-[9px] text-zinc-500 tracking-wider uppercase">AUTHENTICATION REQUIRED</p>
          </div>

          {/* Secure status readout */}
          <div className="bg-zinc-950 border border-noir-border p-4 rounded mb-6 select-none">
            <div className="flex items-center gap-2 mb-1.5">
              <Shield className="w-3.5 h-3.5 text-gold/80" />
              <span className="font-mono text-[10px] text-zinc-500 tracking-wider">GATEWAY SYSTEM STATUS</span>
            </div>
            <p className="font-mono text-[11px] font-semibold text-white tracking-wide leading-relaxed">
              {statusMessage}
            </p>
            
            {(fingerprintScanning || isDecrypting) && (
              <div className="mt-3">
                <div className="w-full bg-noir-border h-[2px] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: '0%' }}
                    animate={{ width: `${scanProgress}%` }}
                    className="h-full bg-gold"
                  />
                </div>
                <div className="flex justify-between items-center mt-1.5">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase">DECRYPTING SYSTEM BLOCKS</span>
                  <span className="font-mono text-[9px] text-gold font-bold">{Math.round(scanProgress)}%</span>
                </div>
              </div>
            )}
          </div>

          {/* Form password controls */}
          <form onSubmit={handleManualAccess} className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] text-zinc-500 tracking-wider uppercase mb-1.5-wide">
                ENTER EXECUTIVE PASSWORD
              </label>
              <div className="relative">
                <input
                  type="password"
                  disabled={isDecrypting || fingerprintScanning}
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="Insert secure passcode"
                  className="w-full bg-zinc-950 border border-noir-border focus:border-gold rounded p-3 text-sm text-white font-mono placeholder:text-zinc-800 outline-none transition-all duration-300 pr-10"
                />
                <Key className="absolute right-3.5 top-3.5 w-4 h-4 text-zinc-700" />
              </div>
              <p className="mt-1.5 font-mono text-[9px] text-zinc-500 tracking-wide">
                Tip: Enter any password (and click Scan Biometric to test)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="submit"
                disabled={isDecrypting || fingerprintScanning}
                className="bg-gold hover:bg-gold-bright text-noir-obsidian font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.25)] disabled:opacity-40"
              >
                SUBMIT PASSWORD
              </button>
              <button
                type="button"
                onClick={startBiometricScan}
                disabled={isDecrypting || fingerprintScanning}
                className="border border-gold/40 hover:border-gold hover:bg-gold/5 text-gold font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300 disabled:opacity-40 flex items-center justify-center gap-1.5"
              >
                <Fingerprint className="w-3.5 h-3.5 text-gold" />
                BIOMETRIC SCAN
              </button>
            </div>
          </form>

          {errorCount > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 flex items-center gap-2 p-2.5 bg-red-950/20 border border-red-900/30 rounded"
            >
              <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
              <span className="font-mono text-[10px] text-red-400">
                INCORRECT PASSWORD ENCOUNTERED. SYSTEM RETRY COUNT: {errorCount}
              </span>
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* Footer Status Log Area */}
      <footer className="w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-end mt-8 border-t border-noir-border/30 pt-6 max-w-7xl mx-auto">
        <div>
          <span className="font-mono text-[10px] text-gold tracking-widest uppercase block mb-2">LIVE SYSTEM EVENTS</span>
          <div className="bg-zinc-950 border border-noir-border p-3 rounded font-mono text-[10px] space-y-1.5 h-[115px] overflow-y-auto select-none">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-2 items-start leading-4">
                <span className="text-zinc-600 shrink-0">[{log.timestamp}]</span>
                <span className={`shrink-0 font-bold ${
                  log.type === 'success' ? 'text-emerald-500' :
                  log.type === 'warn' ? 'text-amber-500' : 'text-zinc-400'
                }`}>
                  {log.type.toUpperCase()}:
                </span>
                <span className="text-zinc-400 select-all">{log.message}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:items-end font-mono text-[9px] text-zinc-500 leading-relaxed uppercase">
          <span>AURELIAN PRIVATE CRYPSE SYSTEM</span>
          <span className="text-gold/50">STORAGE LOCATION: SWITZERLAND SAFE DIRECTIVE 12</span>
          <span>SYSTEM CHOCK: UTC SECURED TERMINAL</span>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Key, RefreshCw, Copy, Check, Plus, Code, AlertCircle, Trash2, Cpu, FileJson, Settings, ShieldAlert 
} from 'lucide-react';
import { SecretKey } from '../types';
import CinemaCard from './CinemaCard';

interface DeveloperConsoleProps {
  keys: SecretKey[];
  onGenerateKey: (name: string, rateLimit: string) => void;
  onRevokeKey: (id: string) => void;
}

export default function DeveloperConsole({
  keys,
  onGenerateKey,
  onRevokeKey
}: DeveloperConsoleProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyRateLimit, setNewKeyRateLimit] = useState('100/sec');
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  
  const [activeTab, setActiveTab] = useState<'shell' | 'javascript' | 'python'>('shell');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    onGenerateKey(newKeyName, newKeyRateLimit);
    setNewKeyName('');
    setModalOpen(false);
  };

  const getCodeSnippet = () => {
    const activeKey = keys.filter(k => k.status === 'ACTIVE')[0]?.keyPreview || 'aur_live_4a1f...8bf9';
    switch (activeTab) {
      case 'shell':
        return `curl -X POST "https://api.aurelian.ch/v1/vault/transfer" \\\n  -H "Authorization: Bearer ${activeKey}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"vaultId": "ZH-01", "action": "SECURE_TRANSFER"}'`;
      case 'javascript':
        return `const aurelian = require('@aurelian/sdk')('${activeKey}');\n\n(async () => {\n  const secureLedger = await aurelian.ledger.retrieve();\n  console.log(\`Vault capital: \${secureLedger.totalUSD} USD\`);\n})();`;
      case 'python':
        return `import aurelian_secure\n\nclient = aurelian_secure.Client(api_key="${activeKey}")\nledger = client.ledger.retrieve()\n\nprint(f"Vault security is: {ledger.status}")`;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Upper header navigation */}
      <div className="custom-glass p-5 rounded-lg bg-zinc-950/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="font-mono text-[10px] text-zinc-500 tracking-wider">AURELIAN PRIVATE API ENGINE</span>
          <h2 className="font-display font-medium text-xl text-white tracking-wide">Secure API Token Secrets</h2>
          <p className="font-mono text-[9px] text-gold tracking-widest uppercase mt-0.5">SECURE CREDENTIAL MANAGER // ACTIVE STATUS</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-gold hover:bg-gold-bright text-noir-obsidian font-mono font-medium text-xs tracking-widest px-4 py-2.5 rounded cursor-pointer transition-all duration-300 hover:shadow-[0_0_12px_rgba(212,175,55,0.25)] flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          GENERATE API TOKEN
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Token Listings list */}
        <div className="lg:col-span-2">
          <CinemaCard delay={0.1}>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-noir-border/30">
              <h3 className="font-display font-semibold text-white text-xs tracking-widest uppercase">
                ACTIVE API TOKENS ({keys.length})
              </h3>
              <span className="font-mono text-[9px] text-zinc-500 uppercase">PRIVATE LOG REGISTER</span>
            </div>

            <div className="space-y-3.5">
              {keys.map((key) => (
                <div 
                  key={key.id}
                  className="bg-zinc-950/40 border border-noir-border hover:border-zinc-800 p-4 rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mt-1">
                      <Key className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-xs text-white">{key.name}</h4>
                      <p className="font-mono text-[9px] text-zinc-500 mt-1 uppercase">
                        ID: {key.id} <span className="mx-1.5">|</span> LIMIT: {key.rateLimit} <span className="mx-1.5">|</span> CREATED: {key.createdAt}
                      </p>
                      <div className="flex items-center gap-2 mt-2 bg-zinc-950 border border-noir-border/55 rounded px-2.5 py-1 w-fit">
                        <span className="font-mono text-[10px] text-gold">{key.keyPreview}</span>
                        <button 
                          onClick={() => handleCopy(key.id, key.keyPreview)} 
                          className="text-zinc-500 hover:text-white cursor-pointer"
                        >
                          {copiedKeyId === key.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    <div className="flex flex-col items-end mr-3">
                      <span className="font-mono text-[8px] text-zinc-500 uppercase">TOKEN STATUS</span>
                      <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">ONLINE</span>
                    </div>
                    <button
                      onClick={() => onRevokeKey(key.id)}
                      className="p-2 border border-red-950 hover:bg-red-950/20 text-red-500 rounded hover:border-red-500 transition-colors duration-200 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CinemaCard>
        </div>

        {/* Live Snippet Visualizer */}
        <div className="lg:col-span-1">
          <CinemaCard delay={0.2} className="flex flex-col justify-between h-full bg-zinc-950/30">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-4 h-4 text-gold" />
                <h3 className="font-display font-semibold text-white text-xs tracking-widest uppercase">
                  INTEGRATION SNIPPET
                </h3>
              </div>

              <div className="flex border-b border-noir-border/30 mb-3">
                <button
                  onClick={() => setActiveTab('shell')}
                  className={`font-mono text-[9px] pb-2 px-3 tracking-wider transition-all cursor-pointer ${
                    activeTab === 'shell' ? 'border-b border-gold text-gold font-bold' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  CURL
                </button>
                <button
                  onClick={() => setActiveTab('javascript')}
                  className={`font-mono text-[9px] pb-2 px-3 tracking-wider transition-all cursor-pointer ${
                    activeTab === 'javascript' ? 'border-b border-gold text-gold font-bold' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  NODE_JS
                </button>
                <button
                  onClick={() => setActiveTab('python')}
                  className={`font-mono text-[9px] pb-2 px-3 tracking-wider transition-all cursor-pointer ${
                    activeTab === 'python' ? 'border-b border-gold text-gold font-bold' : 'text-zinc-500 hover:text-zinc-400'
                  }`}
                >
                  PYTHON
                </button>
              </div>

              <div className="relative font-mono text-[10px] bg-zinc-950 border border-noir-border/70 rounded p-4 overflow-x-auto text-zinc-400 whitespace-pre-wrap leading-5 h-[190px]">
                {getCodeSnippet()}
                <button
                  onClick={() => handleCopy('code', getCodeSnippet())}
                  className="absolute top-2.5 right-2.5 p-1 bg-zinc-900 border border-noir-border text-zinc-500 hover:text-white rounded cursor-pointer"
                >
                  {copiedKeyId === 'code' ? (
                    <Check className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
              
              <p className="font-mono text-[8px] text-zinc-500 mt-2">
                Note: All credentials rely on Swiss secure cryptographic protocols.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-noir-border/30">
              <div className="flex items-start gap-2 bg-gold/5 border border-gold/10 p-3 rounded">
                <AlertCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p className="font-mono text-[9px] text-zinc-400 leading-4">
                  API tokens grant programmatic vault relocation access. Hold raw keys securely.
                </p>
              </div>
            </div>
          </CinemaCard>
        </div>

      </div>

      {/* Generate token modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-noir-card border border-gold/30 rounded-lg p-6 max-w-md w-full relative"
            >
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h3 className="font-display font-medium text-white text-md">Configure Token Access</h3>
                  <p className="font-mono text-[9px] text-gold tracking-widest uppercase">ENCRYPTED CREDENTIAL DEFINITION</p>
                </div>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-zinc-550 hover:text-white font-mono text-xs cursor-pointer"
                >
                  [CLOSE]
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] text-zinc-500 tracking-wider mb-1.5 uppercase">
                    APPLICATION TOKEN SIGNIFIER / DESCRIPTION
                  </label>
                  <input
                    required
                    type="text"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="e.g. Zurich Relocation Engine v2"
                    className="w-full bg-zinc-950 border border-noir-border focus:border-gold rounded p-3 text-sm text-white font-mono placeholder:text-zinc-700 outline-none transition-all duration-150"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-zinc-500 tracking-wider mb-1.5 uppercase">
                    DESIRED RATE LIMIT LEVEL
                  </label>
                  <select
                    value={newKeyRateLimit}
                    onChange={(e) => setNewKeyRateLimit(e.target.value)}
                    className="w-full bg-zinc-950 border border-noir-border focus:border-gold rounded p-3 text-xs text-white font-mono outline-none cursor-pointer transition-all duration-150"
                  >
                    <option value="100/sec">STANDARD: 100 REQUESTS/SEC SECURED</option>
                    <option value="500/sec">MEDIUM: 500 REQUESTS/SEC SECURED</option>
                    <option value="UNLIMITED">VIP: UNLIMITED SYSTEM ACCESS</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-bright text-noir-obsidian font-mono font-medium text-xs tracking-widest py-3 rounded cursor-pointer transition-all duration-300"
                >
                  GENERATE & LOG KEY TO REGISTER
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

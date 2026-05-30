export interface Asset {
  id: string;
  name: string;
  type: 'sovereign_key' | 'prestige_metal' | 'node_license' | 'cryptographic';
  valueUSD: number;
  amount: number;
  unit: string;
  securityLevel: 'MAXIMUM' | 'HIGH' | 'AIRGAPPED';
  location: string;
  status: 'SECURE' | 'VERIFYING' | 'TRANSIT';
  perfHistory: number[];
}

export interface Transaction {
  id: string;
  timestamp: string;
  assetName: string;
  type: 'LOCK' | 'UNLOCK' | 'DEPOSIT' | 'AUDIT' | 'TRANSIT';
  amount: string;
  nodeSignature: string;
  status: 'CONFIRMED' | 'PENDING' | 'SIGNING';
}

export interface SecretKey {
  id: string;
  name: string;
  keyPreview: string;
  createdAt: string;
  lastUsed: string;
  status: 'ACTIVE' | 'REVOKED';
  rateLimit: string;
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warn' | 'error' | 'critical';
}

export interface HardwareVault {
  id: string;
  name: string;
  location: string;
  temp: number;
  integrity: number;
  lockStatus: 'SECURED' | 'BYPASS_REQUIRED' | 'MAINTENANCE';
  biometricStatus: 'ACTIVE' | 'STANDBY';
  lasers: boolean;
}

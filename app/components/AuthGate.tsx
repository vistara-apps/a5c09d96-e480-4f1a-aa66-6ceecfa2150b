'use client';

import { ReactNode } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

interface AuthGateProps {
  children: ReactNode;
}

export function AuthGate({ children }: AuthGateProps) {
  const { address, isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="text-center space-y-6">
        <div className="glass-card p-8 max-w-md mx-auto rounded-xl">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Welcome to Daily Dose of Awesome!
          </h2>
          <p className="text-text-secondary mb-6">
            Connect your wallet to start spinning for daily insights and rewards.
          </p>
          
          <Wallet>
            <ConnectWallet>
              <button className="btn-primary w-full">
                Connect Wallet
              </button>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* User Info */}
      <div className="flex items-center justify-center mb-8">
        <div className="glass-card px-6 py-3 rounded-full flex items-center space-x-3">
          <Avatar address={address} className="w-8 h-8" />
          <Name address={address} className="text-text-primary font-medium" />
        </div>
      </div>
      
      {children}
    </div>
  );
}

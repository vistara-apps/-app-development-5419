import React from 'react';
import { Coins } from 'lucide-react';

interface TokenBalanceDisplayProps {
  balance: number;
  className?: string;
}

export function TokenBalanceDisplay({ balance, className = '' }: TokenBalanceDisplayProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="flex items-center bg-gradient-to-r from-accent to-orange-500 text-white px-4 py-2 rounded-lg shadow-md">
        <Coins className="w-5 h-5 mr-2" />
        <span className="font-semibold">{balance.toLocaleString()}</span>
        <span className="text-sm ml-1 opacity-90">SKL</span>
      </div>
    </div>
  );
}
import React from 'react';
import { Award, Calendar, Shield } from 'lucide-react';
import { Credential } from '../types';

interface CredentialBadgeProps {
  credential: Credential;
  variant?: 'small' | 'large' | 'printable';
}

export function CredentialBadge({ credential, variant = 'large' }: CredentialBadgeProps) {
  const isSmall = variant === 'small';
  const isLarge = variant === 'large';

  return (
    <div className={`bg-gradient-to-br from-primary to-accent text-white rounded-lg shadow-card ${
      isSmall ? 'p-4' : isLarge ? 'p-6' : 'p-8'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <Award className={`${isSmall ? 'w-6 h-6' : 'w-8 h-8'}`} />
        {credential.isOnChain && (
          <div className="flex items-center">
            <Shield className="w-4 h-4 mr-1" />
            <span className="text-xs">On-Chain</span>
          </div>
        )}
      </div>

      <h3 className={`font-bold mb-2 ${isSmall ? 'text-lg' : 'text-xl'}`}>
        {credential.courseName}
      </h3>

      <p className={`opacity-90 mb-4 ${isSmall ? 'text-sm' : 'text-base'}`}>
        Issued by {credential.issuer}
      </p>

      <div className="flex items-center text-sm opacity-75">
        <Calendar className="w-4 h-4 mr-2" />
        <span>Issued: {new Date(credential.issueDate).toLocaleDateString()}</span>
      </div>

      {!isSmall && (
        <div className="mt-4 pt-4 border-t border-white/20">
          <p className="text-xs opacity-75">
            Credential ID: {credential.credentialId}
          </p>
        </div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { CredentialBadge } from '../components/CredentialBadge';
import { Download, Share2, Award, Shield, Calendar } from 'lucide-react';
import { mockCredentials } from '../data/mockData';

export function Credentials() {
  const [selectedCredential, setSelectedCredential] = useState<string | null>(null);

  const handleDownload = (credentialId: string) => {
    // In a real app, this would generate and download a PDF certificate
    console.log('Downloading credential:', credentialId);
    alert('Certificate download would start here!');
  };

  const handleShare = (credentialId: string) => {
    // In a real app, this would open a share dialog or copy link
    console.log('Sharing credential:', credentialId);
    if (navigator.share) {
      navigator.share({
        title: 'My SkillChain Credential',
        text: 'Check out my verified learning credential!',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Your Credentials</h1>
          <p className="text-textSecondary">Manage and showcase your verified achievements</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-textSecondary">
          <Shield className="w-4 h-4" />
          <span>All credentials are blockchain-verified</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <Award className="w-8 h-8 text-accent mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{mockCredentials.length}</p>
              <p className="text-sm text-textSecondary">Total Credentials</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <Shield className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">
                {mockCredentials.filter(c => c.isOnChain).length}
              </p>
              <p className="text-sm text-textSecondary">On-Chain Verified</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-blue-500 mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">2024</p>
              <p className="text-sm text-textSecondary">Most Recent Year</p>
            </div>
          </div>
        </div>
      </div>

      {/* Credentials Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-textPrimary">Your Achievements</h2>
        
        {mockCredentials.length === 0 ? (
          <div className="text-center py-12 bg-surface rounded-lg shadow-card">
            <Award className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-textPrimary mb-2">No credentials yet</h3>
            <p className="text-textSecondary mb-6">Complete courses to earn your first credential</p>
            <button className="btn-primary">
              Explore Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCredentials.map(credential => (
              <div key={credential.credentialId} className="relative group">
                <CredentialBadge credential={credential} variant="large" />
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleShare(credential.credentialId)}
                      className="p-2 bg-white/90 rounded-lg shadow-md hover:bg-white transition-colors"
                      title="Share credential"
                    >
                      <Share2 className="w-4 h-4 text-textPrimary" />
                    </button>
                    <button
                      onClick={() => handleDownload(credential.credentialId)}
                      className="p-2 bg-white/90 rounded-lg shadow-md hover:bg-white transition-colors"
                      title="Download certificate"
                    >
                      <Download className="w-4 h-4 text-textPrimary" />
                    </button>
                  </div>
                </div>

                {/* Verification Status */}
                <div className="mt-4 p-3 bg-surface rounded-lg border border-green-200">
                  <div className="flex items-center text-green-700">
                    <Shield className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">
                      {credential.isOnChain ? 'Blockchain Verified' : 'Pending Verification'}
                    </span>
                  </div>
                  {credential.isOnChain && (
                    <p className="text-xs text-green-600 mt-1">
                      Credential ID: {credential.credentialId}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio Section */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-xl font-semibold text-textPrimary mb-4">Credential Portfolio</h3>
        <p className="text-textSecondary mb-6">
          Share your verified achievements with employers, educational institutions, and professional networks.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="btn-primary">
            Generate Portfolio Link
          </button>
          <button className="btn-secondary">
            Export All Credentials
          </button>
          <button className="btn-secondary">
            Connect to LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}
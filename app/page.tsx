'use client';

import { useState } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity, Name, Avatar, Address } from '@coinbase/onchainkit/identity';
import { DEAL_STAGES, DealStage, Deal, Contact } from '@/app/types';
import { useDealStore } from '@/app/store/deals';
import { StageColumn } from '@/app/components/StageColumn';
import { Sidebar } from '@/app/components/Sidebar';
import { PipelineStats } from '@/app/components/PipelineStats';
import { DealForm } from '@/app/components/DealForm';
import { DealDetails } from '@/app/components/DealDetails';
import { Button } from '@/app/components/ui/Button';
import { Plus, BarChart3, Menu, X } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function Home() {
  const { address } = useAccount();
  const { deals } = useDealStore();
  
  // Modal states
  const [showDealForm, setShowDealForm] = useState(false);
  const [showDealDetails, setShowDealDetails] = useState(false);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<string | undefined>();
  const [editingDeal, setEditingDeal] = useState<Deal | undefined>();
  const [newDealStage, setNewDealStage] = useState<DealStage | undefined>();
  
  // UI states
  const [showSidebar, setShowSidebar] = useState(true);
  const [showStats, setShowStats] = useState(true);
  
  const handleAddDeal = (stage?: DealStage) => {
    setNewDealStage(stage);
    setEditingDeal(undefined);
    setShowDealForm(true);
  };
  
  const handleDealClick = (dealId: string) => {
    setSelectedDealId(dealId);
    setShowDealDetails(true);
  };
  
  const handleEditDeal = () => {
    const deal = deals.find(d => d.id === selectedDealId);
    if (deal) {
      setEditingDeal(deal);
      setNewDealStage(undefined);
      setShowDealDetails(false);
      setShowDealForm(true);
    }
  };
  
  const handleContactClick = (contact: Contact) => {
    setSelectedContactId(contact.id);
  };
  
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="glass-effect rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="lg:hidden p-2 text-white hover:bg-white/10 rounded-md transition-colors"
              >
                {showSidebar ? <X size={20} /> : <Menu size={20} />}
              </button>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <BarChart3 size={20} className="text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white">DealFlow</h1>
              </div>
              
              <Button
                onClick={() => handleAddDeal()}
                variant="primary"
                className="flex items-center"
              >
                <Plus size={16} className="mr-2" />
                Add Deal
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowStats(!showStats)}
                className="p-2 text-white hover:bg-white/10 rounded-md transition-colors"
              >
                <BarChart3 size={20} />
              </button>
              
              {address ? (
                <Identity address={address}>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
              ) : (
                <ConnectWallet />
              )}
            </div>
          </div>
        </header>
        
        <div className="flex gap-6">
          {/* Sidebar */}
          {showSidebar && (
            <div className="flex-shrink-0">
              <Sidebar 
                onContactClick={handleContactClick}
                selectedContactId={selectedContactId}
              />
            </div>
          )}
          
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Pipeline Stats */}
            {showStats && <PipelineStats />}
            
            {/* Pipeline Board */}
            <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {DEAL_STAGES.map((stage) => (
                <StageColumn
                  key={stage}
                  stage={stage}
                  onAddDeal={() => handleAddDeal(stage)}
                  onDealClick={handleDealClick}
                />
              ))}
            </div>
            
            {/* Empty State */}
            {deals.length === 0 && (
              <div className="glass-effect rounded-lg p-12 text-center">
                <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Welcome to DealFlow!</h3>
                <p className="text-gray-300 mb-6">
                  Start building your sales pipeline by creating your first deal.
                </p>
                <Button
                  onClick={() => handleAddDeal()}
                  variant="primary"
                  className="flex items-center mx-auto"
                >
                  <Plus size={16} className="mr-2" />
                  Create Your First Deal
                </Button>
              </div>
            )}
          </div>
        </div>
        
        {/* Modals */}
        <DealForm
          isOpen={showDealForm}
          onClose={() => setShowDealForm(false)}
          deal={editingDeal}
          initialStage={newDealStage}
        />
        
        <DealDetails
          isOpen={showDealDetails}
          onClose={() => setShowDealDetails(false)}
          dealId={selectedDealId}
          onEdit={handleEditDeal}
        />
      </div>
    </div>
  );
}

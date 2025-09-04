'use client';

import { useDealStore } from '@/app/store/deals';
import { DealStage, DEAL_STAGES, STAGE_COLORS } from '@/app/types';
import { DollarSign, TrendingUp, Users, Calendar } from 'lucide-react';

export function PipelineStats() {
  const { deals, contacts } = useDealStore();
  
  const getTotalValue = () => {
    return deals.reduce((total, deal) => total + deal.value, 0);
  };
  
  const getWinRate = () => {
    const closedDeals = deals.filter(deal => 
      deal.stage === DealStage.CLOSED_WON || deal.stage === DealStage.CLOSED_LOST
    );
    const wonDeals = deals.filter(deal => deal.stage === DealStage.CLOSED_WON);
    
    if (closedDeals.length === 0) return 0;
    return Math.round((wonDeals.length / closedDeals.length) * 100);
  };
  
  const getUpcomingFollowUps = () => {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    
    return deals.filter(deal => {
      if (!deal.follow_up_date) return false;
      const followUpDate = new Date(deal.follow_up_date);
      return followUpDate >= today && followUpDate <= nextWeek;
    }).length;
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: amount >= 1000000 ? 'compact' : 'standard',
    }).format(amount);
  };
  
  const getStageDistribution = () => {
    return DEAL_STAGES.map(stage => {
      const stageDeals = deals.filter(deal => deal.stage === stage);
      const percentage = deals.length > 0 ? Math.round((stageDeals.length / deals.length) * 100) : 0;
      return { stage, count: stageDeals.length, percentage };
    });
  };
  
  const stageDistribution = getStageDistribution();
  
  return (
    <div className="glass-effect rounded-lg p-6 mb-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
        <TrendingUp size={20} className="mr-2" />
        Pipeline Overview
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center text-green-400 mb-2">
            <DollarSign size={24} />
          </div>
          <div className="text-2xl font-bold text-white">
            {formatCurrency(getTotalValue())}
          </div>
          <div className="text-sm text-gray-300">Total Pipeline Value</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center text-blue-400 mb-2">
            <TrendingUp size={24} />
          </div>
          <div className="text-2xl font-bold text-white">{getWinRate()}%</div>
          <div className="text-sm text-gray-300">Win Rate</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center text-purple-400 mb-2">
            <Users size={24} />
          </div>
          <div className="text-2xl font-bold text-white">{contacts.length}</div>
          <div className="text-sm text-gray-300">Total Contacts</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center text-yellow-400 mb-2">
            <Calendar size={24} />
          </div>
          <div className="text-2xl font-bold text-white">{getUpcomingFollowUps()}</div>
          <div className="text-sm text-gray-300">Follow-ups This Week</div>
        </div>
      </div>
      
      {/* Stage Distribution */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-300 mb-3">Stage Distribution</h3>
        {stageDistribution.map(({ stage, count, percentage }) => (
          <div key={stage} className="flex items-center justify-between">
            <div className="flex items-center flex-1">
              <div className={`w-3 h-3 rounded-full ${STAGE_COLORS[stage]} mr-2`} />
              <span className="text-sm text-white">{stage}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-300">{count} deals</div>
              <div className="w-20 bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${STAGE_COLORS[stage]}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="text-sm text-gray-300 w-10">{percentage}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { DealStage, STAGE_COLORS } from '@/app/types';
import { useDealStore } from '@/app/store/deals';
import { DealCard } from './DealCard';
import { Button } from './ui/Button';
import { Plus } from 'lucide-react';

interface StageColumnProps {
  stage: DealStage;
  onAddDeal: () => void;
  onDealClick: (dealId: string) => void;
}

export function StageColumn({ stage, onAddDeal, onDealClick }: StageColumnProps) {
  const { getDealsByStage } = useDealStore();
  const deals = getDealsByStage(stage);
  
  const getTotalValue = () => {
    return deals.reduce((total, deal) => total + deal.value, 0);
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: amount >= 1000000 ? 'compact' : 'standard',
    }).format(amount);
  };
  
  return (
    <div className="stage-column">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full ${STAGE_COLORS[stage]} mr-2`} />
          <h2 className="text-lg font-semibold text-white">{stage}</h2>
          <span className="ml-2 text-sm text-gray-300">({deals.length})</span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={onAddDeal}
          className="glass-effect border-white/20 text-white hover:bg-white/20"
        >
          <Plus size={16} />
        </Button>
      </div>
      
      {deals.length > 0 && (
        <div className="mb-4 p-2 glass-effect rounded-md">
          <div className="text-sm text-gray-300">Total Value</div>
          <div className="text-lg font-semibold text-white">
            {formatCurrency(getTotalValue())}
          </div>
        </div>
      )}
      
      <div className="space-y-2">
        {deals.map((deal) => (
          <DealCard
            key={deal.id}
            deal={deal}
            onClick={() => onDealClick(deal.id)}
          />
        ))}
        
        {deals.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <div className="text-sm">No deals in {stage.toLowerCase()}</div>
            <Button
              variant="secondary"
              size="sm"
              onClick={onAddDeal}
              className="mt-2 glass-effect border-white/20 text-white hover:bg-white/20"
            >
              Add First Deal
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

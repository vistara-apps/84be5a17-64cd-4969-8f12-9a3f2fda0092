'use client';

import { Deal, Contact, STAGE_COLORS } from '@/app/types';
import { User, DollarSign, Calendar, MessageSquare } from 'lucide-react';
import { useDealStore } from '@/app/store/deals';

interface DealCardProps {
  deal: Deal;
  compact?: boolean;
  onClick?: () => void;
}

export function DealCard({ deal, compact = false, onClick }: DealCardProps) {
  const { getContactById } = useDealStore();
  const contact = getContactById(deal.contact_id);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };
  
  return (
    <div 
      className={`deal-card ${compact ? 'p-3' : 'p-4'} mb-3 text-white`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className={`font-semibold ${compact ? 'text-sm' : 'text-base'} truncate flex-1 mr-2`}>
          {deal.name}
        </h3>
        <div className={`w-3 h-3 rounded-full ${STAGE_COLORS[deal.stage]} flex-shrink-0`} />
      </div>
      
      <div className="space-y-2">
        {contact && (
          <div className="flex items-center text-sm text-gray-300">
            <User size={14} className="mr-1" />
            <span className="truncate">{contact.name}</span>
          </div>
        )}
        
        <div className="flex items-center text-sm text-gray-300">
          <DollarSign size={14} className="mr-1" />
          <span>{formatCurrency(deal.value)}</span>
        </div>
        
        {deal.follow_up_date && (
          <div className="flex items-center text-sm text-yellow-300">
            <Calendar size={14} className="mr-1" />
            <span>Follow up: {formatDate(deal.follow_up_date)}</span>
          </div>
        )}
        
        {deal.notes && (
          <div className="flex items-start text-sm text-gray-300">
            <MessageSquare size={14} className="mr-1 mt-0.5" />
            <span className="truncate">{deal.notes}</span>
          </div>
        )}
      </div>
    </div>
  );
}

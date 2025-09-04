'use client';

import { useState } from 'react';
import { Deal, DealStage, DEAL_STAGES, STAGE_COLORS } from '@/app/types';
import { useDealStore } from '@/app/store/deals';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import { User, DollarSign, Calendar, MessageSquare, ArrowRight, Edit, Trash2 } from 'lucide-react';

interface DealDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  dealId: string | null;
  onEdit: () => void;
}

export function DealDetails({ isOpen, onClose, dealId, onEdit }: DealDetailsProps) {
  const { deals, getContactById, moveDealToStage, deleteDeal } = useDealStore();
  const deal = deals.find(d => d.id === dealId);
  const contact = deal ? getContactById(deal.contact_id) : null;
  
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  if (!deal) return null;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  const getNextStage = () => {
    const currentIndex = DEAL_STAGES.indexOf(deal.stage);
    if (currentIndex < DEAL_STAGES.length - 1) {
      return DEAL_STAGES[currentIndex + 1];
    }
    return null;
  };
  
  const handleMoveToNext = () => {
    const nextStage = getNextStage();
    if (nextStage) {
      moveDealToStage(deal.id, nextStage);
    }
  };
  
  const handleDelete = () => {
    deleteDeal(deal.id);
    setShowDeleteConfirm(false);
    onClose();
  };
  
  const nextStage = getNextStage();
  const isFollowUpDue = deal.follow_up_date && new Date(deal.follow_up_date) <= new Date();
  
  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Deal Details"
        className="max-w-lg"
      >
        <div className="space-y-6">
          {/* Deal Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">{deal.name}</h3>
              <div className="flex items-center mb-2">
                <div className={`w-3 h-3 rounded-full ${STAGE_COLORS[deal.stage]} mr-2`} />
                <span className="text-gray-300">{deal.stage}</span>
              </div>
            </div>
          </div>
          
          {/* Deal Info */}
          <div className="space-y-3">
            {contact && (
              <div className="flex items-center text-gray-300">
                <User size={16} className="mr-3" />
                <div>
                  <div className="text-white font-medium">{contact.name}</div>
                  {contact.email && <div className="text-sm">{contact.email}</div>}
                  {contact.phone && <div className="text-sm">{contact.phone}</div>}
                </div>
              </div>
            )}
            
            <div className="flex items-center text-gray-300">
              <DollarSign size={16} className="mr-3" />
              <span className="text-white font-medium">{formatCurrency(deal.value)}</span>
            </div>
            
            {deal.follow_up_date && (
              <div className={`flex items-center ${isFollowUpDue ? 'text-yellow-300' : 'text-gray-300'}`}>
                <Calendar size={16} className="mr-3" />
                <div>
                  <div className="text-white font-medium">Follow-up Date</div>
                  <div className="text-sm">
                    {formatDate(deal.follow_up_date)}
                    {isFollowUpDue && <span className="ml-2 text-yellow-300 font-medium">• Due!</span>}
                  </div>
                </div>
              </div>
            )}
            
            {deal.notes && (
              <div className="flex items-start text-gray-300">
                <MessageSquare size={16} className="mr-3 mt-1" />
                <div>
                  <div className="text-white font-medium mb-1">Notes</div>
                  <div className="text-sm text-gray-300">{deal.notes}</div>
                </div>
              </div>
            )}
          </div>
          
          {/* Actions */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            {nextStage && (
              <Button
                onClick={handleMoveToNext}
                className="w-full flex items-center justify-center"
                variant="primary"
              >
                Move to {nextStage}
                <ArrowRight size={16} className="ml-2" />
              </Button>
            )}
            
            <div className="flex gap-3">
              <Button
                onClick={onEdit}
                variant="secondary"
                className="flex-1 glass-effect border-white/20 text-white hover:bg-white/20"
              >
                <Edit size={16} className="mr-2" />
                Edit Deal
              </Button>
              
              <Button
                onClick={() => setShowDeleteConfirm(true)}
                variant="destructive"
                className="flex-1"
              >
                <Trash2 size={16} className="mr-2" />
                Delete
              </Button>
            </div>
          </div>
          
          {/* Metadata */}
          <div className="text-xs text-gray-400 pt-3 border-t border-white/10">
            <div>Created: {formatDate(deal.created_at)}</div>
            <div>Updated: {formatDate(deal.updated_at)}</div>
          </div>
        </div>
      </Modal>
      
      {/* Delete Confirmation */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete Deal"
      >
        <div className="space-y-4">
          <p className="text-gray-300">
            Are you sure you want to delete "{deal.name}"? This action cannot be undone.
          </p>
          
          <div className="flex gap-3">
            <Button
              onClick={() => setShowDeleteConfirm(false)}
              variant="secondary"
              className="flex-1 glass-effect border-white/20 text-white hover:bg-white/20"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              variant="destructive"
              className="flex-1"
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

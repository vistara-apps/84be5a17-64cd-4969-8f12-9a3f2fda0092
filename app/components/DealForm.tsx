'use client';

import { useState, useEffect } from 'react';
import { Deal, DealStage, Contact, DEAL_STAGES } from '@/app/types';
import { useDealStore } from '@/app/store/deals';
import { Button } from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { Modal } from './ui/Modal';

interface DealFormProps {
  isOpen: boolean;
  onClose: () => void;
  deal?: Deal;
  initialStage?: DealStage;
}

export function DealForm({ isOpen, onClose, deal, initialStage }: DealFormProps) {
  const { addDeal, updateDeal, contacts, addContact } = useDealStore();
  
  const [formData, setFormData] = useState({
    name: '',
    stage: initialStage || DealStage.PROSPECTING,
    value: '',
    contact_id: '',
    follow_up_date: '',
    notes: '',
  });
  
  const [newContactName, setNewContactName] = useState('');
  const [showNewContact, setShowNewContact] = useState(false);
  
  useEffect(() => {
    if (deal) {
      setFormData({
        name: deal.name,
        stage: deal.stage,
        value: deal.value.toString(),
        contact_id: deal.contact_id,
        follow_up_date: deal.follow_up_date || '',
        notes: deal.notes || '',
      });
    } else {
      setFormData({
        name: '',
        stage: initialStage || DealStage.PROSPECTING,
        value: '',
        contact_id: '',
        follow_up_date: '',
        notes: '',
      });
    }
  }, [deal, initialStage]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let contactId = formData.contact_id;
    
    // Create new contact if needed
    if (showNewContact && newContactName.trim()) {
      const newContact = {
        name: newContactName.trim(),
        email: '',
        phone: '',
      };
      addContact(newContact);
      // Get the newly created contact ID (this is a simplification)
      const newContactId = Math.random().toString(36).substr(2, 9);
      contactId = newContactId;
    }
    
    const dealData = {
      name: formData.name,
      stage: formData.stage as DealStage,
      value: parseFloat(formData.value) || 0,
      contact_id: contactId,
      follow_up_date: formData.follow_up_date || undefined,
      notes: formData.notes || undefined,
    };
    
    if (deal) {
      updateDeal(deal.id, dealData);
    } else {
      addDeal(dealData);
    }
    
    onClose();
    setNewContactName('');
    setShowNewContact(false);
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={deal ? 'Edit Deal' : 'Create New Deal'}
      className="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Deal Name
          </label>
          <Input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter deal name"
            required
            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Stage
          </label>
          <select
            value={formData.stage}
            onChange={(e) => setFormData({ ...formData, stage: e.target.value as DealStage })}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {DEAL_STAGES.map((stage) => (
              <option key={stage} value={stage} className="bg-gray-800">
                {stage}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Deal Value
          </label>
          <Input
            type="number"
            step="0.01"
            value={formData.value}
            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
            placeholder="0.00"
            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Contact
          </label>
          {!showNewContact ? (
            <div className="space-y-2">
              <select
                value={formData.contact_id}
                onChange={(e) => setFormData({ ...formData, contact_id: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="" className="bg-gray-800">Select a contact</option>
                {contacts.map((contact) => (
                  <option key={contact.id} value={contact.id} className="bg-gray-800">
                    {contact.name}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowNewContact(true)}
                className="glass-effect border-white/20 text-white hover:bg-white/20"
              >
                + Add New Contact
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <Input
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="Enter contact name"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowNewContact(false)}
                  className="glass-effect border-white/20 text-white hover:bg-white/20"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Follow-up Date
          </label>
          <Input
            type="date"
            value={formData.follow_up_date}
            onChange={(e) => setFormData({ ...formData, follow_up_date: e.target.value })}
            className="bg-white/10 border-white/20 text-white"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Notes
          </label>
          <Textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Add notes about this deal..."
            rows={3}
            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
          />
        </div>
        
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1 glass-effect border-white/20 text-white hover:bg-white/20"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            className="flex-1"
          >
            {deal ? 'Update Deal' : 'Create Deal'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

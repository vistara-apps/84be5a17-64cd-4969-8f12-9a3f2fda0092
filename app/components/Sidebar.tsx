'use client';

import { useState } from 'react';
import { useDealStore } from '@/app/store/deals';
import { Contact } from '@/app/types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { User, Search, Plus, DollarSign } from 'lucide-react';

interface SidebarProps {
  onContactClick: (contact: Contact) => void;
  selectedContactId?: string;
}

export function Sidebar({ onContactClick, selectedContactId }: SidebarProps) {
  const { contacts, getDealsByContactId } = useDealStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (contact.email && contact.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  
  const getTotalDealsValue = (contactId: string) => {
    const deals = getDealsByContactId(contactId);
    return deals.reduce((total, deal) => total + deal.value, 0);
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: amount >= 1000 ? 'compact' : 'standard',
    }).format(amount);
  };
  
  return (
    <div className="w-80 glass-effect rounded-lg p-4 h-[calc(100vh-2rem)] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white flex items-center">
          <User size={20} className="mr-2" />
          Contacts
        </h2>
        <Button
          variant="secondary"
          size="sm"
          className="glass-effect border-white/20 text-white hover:bg-white/20"
        >
          <Plus size={16} />
        </Button>
      </div>
      
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-3 text-gray-400" />
        <Input
          type="text"
          placeholder="Search contacts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
        />
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <User size={48} className="mx-auto mb-2 opacity-50" />
            <div className="text-sm">No contacts found</div>
            {!searchTerm && (
              <Button
                variant="secondary"
                size="sm"
                className="mt-2 glass-effect border-white/20 text-white hover:bg-white/20"
              >
                Add First Contact
              </Button>
            )}
          </div>
        ) : (
          filteredContacts.map((contact) => {
            const dealsCount = getDealsByContactId(contact.id).length;
            const totalValue = getTotalDealsValue(contact.id);
            const isSelected = contact.id === selectedContactId;
            
            return (
              <div
                key={contact.id}
                onClick={() => onContactClick(contact)}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  isSelected 
                    ? 'bg-primary/20 border border-primary/40' 
                    : 'glass-effect hover:bg-white/10'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate">{contact.name}</h3>
                    {contact.email && (
                      <p className="text-sm text-gray-300 truncate">{contact.email}</p>
                    )}
                    {contact.farcaster_handle && (
                      <p className="text-sm text-blue-300">@{contact.farcaster_handle}</p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <div className="text-xs text-gray-400">{dealsCount} deals</div>
                    {totalValue > 0 && (
                      <div className="text-sm text-white flex items-center">
                        <DollarSign size={12} className="mr-1" />
                        {formatCurrency(totalValue)}
                      </div>
                    )}
                  </div>
                </div>
                
                {contact.notes && (
                  <p className="text-xs text-gray-400 mt-2 truncate">{contact.notes}</p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

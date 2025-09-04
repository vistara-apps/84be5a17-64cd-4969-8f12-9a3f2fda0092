'use client';

import { Deal, Contact, DealStage } from '@/app/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DealStore {
  deals: Deal[];
  contacts: Contact[];
  
  // Deal actions
  addDeal: (deal: Omit<Deal, 'id' | 'created_at' | 'updated_at'>) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  moveDealToStage: (id: string, stage: DealStage) => void;
  
  // Contact actions
  addContact: (contact: Omit<Contact, 'id' | 'created_at' | 'updated_at'>) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  
  // Getters
  getDealsByStage: (stage: DealStage) => Deal[];
  getContactById: (id: string) => Contact | undefined;
  getDealsByContactId: (contactId: string) => Deal[];
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useDealStore = create<DealStore>()(
  persist(
    (set, get) => ({
      deals: [],
      contacts: [],
      
      addDeal: (dealData) => set((state) => {
        const newDeal: Deal = {
          ...dealData,
          id: generateId(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        return { deals: [...state.deals, newDeal] };
      }),
      
      updateDeal: (id, updates) => set((state) => ({
        deals: state.deals.map(deal => 
          deal.id === id 
            ? { ...deal, ...updates, updated_at: new Date().toISOString() }
            : deal
        )
      })),
      
      deleteDeal: (id) => set((state) => ({
        deals: state.deals.filter(deal => deal.id !== id)
      })),
      
      moveDealToStage: (id, stage) => set((state) => ({
        deals: state.deals.map(deal => 
          deal.id === id 
            ? { ...deal, stage, updated_at: new Date().toISOString() }
            : deal
        )
      })),
      
      addContact: (contactData) => set((state) => {
        const newContact: Contact = {
          ...contactData,
          id: generateId(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        return { contacts: [...state.contacts, newContact] };
      }),
      
      updateContact: (id, updates) => set((state) => ({
        contacts: state.contacts.map(contact => 
          contact.id === id 
            ? { ...contact, ...updates, updated_at: new Date().toISOString() }
            : contact
        )
      })),
      
      deleteContact: (id) => set((state) => ({
        contacts: state.contacts.filter(contact => contact.id !== id)
      })),
      
      getDealsByStage: (stage) => {
        return get().deals.filter(deal => deal.stage === stage);
      },
      
      getContactById: (id) => {
        return get().contacts.find(contact => contact.id === id);
      },
      
      getDealsByContactId: (contactId) => {
        return get().deals.filter(deal => deal.contact_id === contactId);
      },
    }),
    {
      name: 'dealflow-storage',
    }
  )
);

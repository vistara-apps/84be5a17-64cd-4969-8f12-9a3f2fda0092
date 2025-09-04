export interface Deal {
  id: string;
  name: string;
  stage: DealStage;
  value: number;
  contact_id: string;
  created_at: string;
  updated_at: string;
  follow_up_date?: string;
  notes?: string;
}

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  farcaster_handle?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  farcaster_id: string;
  wallet_address: string;
  created_at: string;
}

export enum DealStage {
  PROSPECTING = 'Prospecting',
  QUALIFIED = 'Qualified',
  PROPOSAL = 'Proposal',
  CLOSED_WON = 'Closed Won',
  CLOSED_LOST = 'Closed Lost',
}

export const DEAL_STAGES = [
  DealStage.PROSPECTING,
  DealStage.QUALIFIED,
  DealStage.PROPOSAL,
  DealStage.CLOSED_WON,
  DealStage.CLOSED_LOST,
];

export const STAGE_COLORS = {
  [DealStage.PROSPECTING]: 'bg-blue-500',
  [DealStage.QUALIFIED]: 'bg-yellow-500',
  [DealStage.PROPOSAL]: 'bg-purple-500',
  [DealStage.CLOSED_WON]: 'bg-green-500',
  [DealStage.CLOSED_LOST]: 'bg-red-500',
};

export interface Transaction {
  id: number;
  job_id: number;
  from_user: number;
  to_user: number;
  amount: number;
  status: TransactionStatus;
  created_at: string;
  Job?: any;
  From?: any;
  To?: any;
}

export type TransactionStatus = 'pending' | 'on_hold' | 'completed' | 'cancelled';

export interface WalletInfo {
  balance: number;
  transactions: Transaction[];
}

export interface AddBalanceRequest {
  firebase_uid: string;
  amount: number;
}

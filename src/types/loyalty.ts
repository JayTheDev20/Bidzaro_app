export interface LoyaltyBalance {
  userId: string;
  points: number;
  currentPoints?: number;
  pointValue?: number;
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
  nextTier?: string;
  nextTierPoints?: number;
  pointsToNextTier?: number;
  lifetimePoints: number;
  recentTransactions?: LoyaltyTransaction[];
}

export interface LoyaltyTransaction {
  id: string;
  userId: string;
  type: 'EARNED' | 'REDEEMED' | 'EXPIRED';
  points: number;
  description: string;
  orderId?: string;
  expiresAt?: string;
  createdAt: string;
}

export interface LoyaltyCalculation {
  orderAmount: number;
  pointsEarned: number;
  multiplier: number;
  bonusPoints: number;
  totalPoints: number;
}

export interface ReferralInfo {
  code: string;
  referralCode?: string;
  referralCount: number;
  totalEarnings: number;
  pendingEarnings: number;
}

export interface ReferralStats {
  referralCode?: string;
  totalReferrals: number;
  successfulReferrals: number;
  pendingReferrals: number;
  totalRewards: number;
  totalEarnings?: number;
  referrerReward?: number;
  availableRewards: number;
}

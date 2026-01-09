export interface LoyaltyBalance {
  userId: string;
  points: number;
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
  nextTier?: string;
  pointsToNextTier?: number;
  lifetimePoints: number;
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
  referralCount: number;
  totalEarnings: number;
  pendingEarnings: number;
}

export interface ReferralStats {
  totalReferrals: number;
  successfulReferrals: number;
  pendingReferrals: number;
  totalRewards: number;
  availableRewards: number;
}

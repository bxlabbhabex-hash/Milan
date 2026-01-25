
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export enum Religion {
  HINDU = 'Hindu',
  MUSLIM = 'Muslim',
  CHRISTIAN = 'Christian',
  SIKH = 'Sikh',
  JAIN = 'Jain',
  BUDDHIST = 'Buddhist',
  OTHER = 'Other'
}

export enum VerificationStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REJECTED = 'Rejected',
  PHOTO_VERIFIED = 'Photo Verified'
}

export enum MembershipLevel {
  FREE = 'Free',
  PREMIUM = 'Premium',
  GOLD = 'Gold',
  PLATINUM = 'Platinum'
}

export enum UserRole {
  CUSTOMER = 'Customer',
  VIP_CONSULTANT = 'VIP Consultant',
  ADMIN = 'Admin',
  VENDOR = 'Vendor'
}

export enum EventServiceCategory {
  APPAREL = 'Party Wear & Couture',
  FLORAL = 'Flowers & Botanical Art',
  DECOR = 'Decoration & Lighting',
  TENT = 'Tent & Structure',
  RECEPTION = 'Reception & Catering'
}

export interface FamilyDetails {
  fatherStatus: string;
  motherStatus: string;
  siblings: string;
  familyType: string;
  familyValues: string;
  aboutFamily?: string;
}

export interface Lifestyle {
  diet: string;
  drinking: string;
  smoking: string;
  hobbies: string[];
  communicationStyle: string;
  lifeGoals: string;
}

export interface PhysicalAttributes {
  height: string;
  weight: string;
  bodyType: string;
  complexion: string;
}

export interface ProfessionalDetails {
  college: string;
  companyName: string;
  designation: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  age: number;
  gender: Gender;
  religion: Religion;
  community?: string;
  motherTongue: string;
  location: string;
  profession: string;
  education: string;
  income: string;
  bio: string;
  imageUrl: string;
  secondaryImages?: string[];
  isPremium: boolean;
  membershipLevel: MembershipLevel;
  verificationStatus: VerificationStatus;
  matchScore?: number;
  familyDetails: FamilyDetails;
  lifestyle: Lifestyle;
  physicalAttributes: PhysicalAttributes;
  professionalDetails: ProfessionalDetails;
  role: UserRole;
  // Vendor specific fields
  businessName?: string;
  serviceCategory?: EventServiceCategory;
  portfolio?: string[];
}

export interface DeepMatchInsight {
  sharedValuesScore: number;
  communicationSyncScore: number;
  lifeGoalsAlignmentScore: number;
  emotionalIntelligenceScore: number;
  growthMindsetScore: number;
  summary: string;
  compatibilityNarrative: string;
  reasoning: {
    values: string;
    communication: string;
    goals: string;
  };
}

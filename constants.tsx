
import { UserProfile, Gender, Religion, VerificationStatus, MembershipLevel, UserRole } from './types';

export const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    fullName: 'Arjun Sharma',
    email: 'arjun.sharma@example.com',
    phoneNumber: '+919876543210',
    role: UserRole.CUSTOMER,
    age: 28,
    gender: Gender.MALE,
    religion: Religion.HINDU,
    community: 'Brahmin',
    motherTongue: 'Hindi',
    location: 'Mumbai, India',
    profession: 'Software Engineer',
    education: 'B.Tech CS',
    income: '20-30 LPA',
    bio: 'Looking for someone who enjoys traveling and quiet evenings at home. I value intelligence and a good sense of humor. I believe in continuous learning and building a peaceful, growth-oriented life together.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=1000',
    secondaryImages: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    isPremium: true,
    membershipLevel: MembershipLevel.PLATINUM,
    verificationStatus: VerificationStatus.APPROVED,
    matchScore: 92,
    familyDetails: {
      fatherStatus: 'Retired Government Officer',
      motherStatus: 'Homemaker',
      siblings: '1 Younger Sister',
      familyType: 'Nuclear',
      familyValues: 'Moderate',
      aboutFamily: 'We are a close-knit family originally from North India, now settled in Mumbai.'
    },
    lifestyle: {
      diet: 'Vegetarian',
      drinking: 'Socially',
      smoking: 'No',
      hobbies: ['Photography', 'Mountain Biking', 'Chess'],
      communicationStyle: 'Direct and honest, prefers deep conversations over small talk.',
      lifeGoals: 'To lead a major tech initiative and eventually start a social impact foundation.'
    },
    physicalAttributes: {
      height: "5'11\"",
      weight: "75 kg",
      bodyType: "Athletic",
      complexion: "Fair"
    },
    professionalDetails: {
      college: "IIT Bombay",
      companyName: "Google India",
      designation: "Senior Staff Engineer"
    }
  },
  {
    id: '2',
    fullName: 'Priya Patel',
    email: 'priya.patel@example.com',
    phoneNumber: '+919876543211',
    role: UserRole.CUSTOMER,
    age: 26,
    gender: Gender.FEMALE,
    religion: Religion.HINDU,
    community: 'Patel',
    motherTongue: 'Gujarati',
    location: 'Ahmedabad, India',
    profession: 'Doctor',
    education: 'MBBS',
    income: '15-20 LPA',
    bio: 'Ambitious and caring individual seeking a partner with similar values. I love classical dance and painting. My profession is my passion, but I also dream of a home filled with art and tradition.',
    imageUrl: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=800&h=1000',
    secondaryImages: [
      'https://images.unsplash.com/photo-1594744803329-a584afbca90f?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    isPremium: false,
    membershipLevel: MembershipLevel.FREE,
    verificationStatus: VerificationStatus.APPROVED,
    matchScore: 88,
    familyDetails: {
      fatherStatus: 'Business Owner',
      motherStatus: 'Teacher',
      siblings: '2 Brothers',
      familyType: 'Joint',
      familyValues: 'Traditional',
      aboutFamily: 'Traditional Gujarati family with strong cultural roots.'
    },
    lifestyle: {
      diet: 'Vegetarian',
      drinking: 'No',
      smoking: 'No',
      hobbies: ['Classical Dance', 'Painting', 'Cooking'],
      communicationStyle: 'Empathetic listener, values emotional intelligence and soft-spoken interactions.',
      lifeGoals: 'To specialize in pediatric surgery and maintain a balanced lifestyle between career and family.'
    },
    physicalAttributes: {
      height: "5'4\"",
      weight: "58 kg",
      bodyType: "Slim",
      complexion: "Wheatish"
    },
    professionalDetails: {
      college: "BJ Medical College",
      companyName: "Apollo Hospitals",
      designation: "Resident Surgeon"
    }
  },
  {
    id: '3',
    fullName: 'Sarah Khan',
    email: 'sarah.khan@example.com',
    phoneNumber: '+919876543212',
    role: UserRole.CUSTOMER,
    age: 27,
    gender: Gender.FEMALE,
    religion: Religion.MUSLIM,
    community: 'Pathan',
    motherTongue: 'Urdu',
    location: 'Lucknow, India',
    profession: 'Architect',
    education: 'B.Arch',
    income: '12-15 LPA',
    bio: 'Passionate about heritage buildings and classical music. I believe in simple living and high thinking. I seek a soul that appreciates history and quiet moments of reflection.',
    imageUrl: 'https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?auto=format&fit=crop&q=80&w=800&h=1000',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    isPremium: true,
    membershipLevel: MembershipLevel.GOLD,
    verificationStatus: VerificationStatus.PENDING,
    matchScore: 75,
    familyDetails: {
      fatherStatus: 'Advocate',
      motherStatus: 'Professor',
      siblings: 'None',
      familyType: 'Nuclear',
      familyValues: 'Liberal'
    },
    lifestyle: {
      diet: 'Non-Vegetarian',
      drinking: 'No',
      smoking: 'No',
      hobbies: ['Sufi Music', 'Restoration', 'Poetry'],
      communicationStyle: 'Philosophical and articulate, enjoys intellectual debates.',
      lifeGoals: 'To restore a significant historical monument and publish a book on architectural heritage.'
    },
    physicalAttributes: {
      height: "5'6\"",
      weight: "60 kg",
      bodyType: "Average",
      complexion: "Fair"
    },
    professionalDetails: {
      college: "AMU Aligarh",
      companyName: "Design Studio Intl",
      designation: "Principal Architect"
    }
  },
  {
    id: '4',
    fullName: 'Ranbir Singh',
    email: 'ranbir.singh@example.com',
    phoneNumber: '+919876543213',
    role: UserRole.CUSTOMER,
    age: 30,
    gender: Gender.MALE,
    religion: Religion.SIKH,
    community: 'Jat Sikh',
    motherTongue: 'Punjabi',
    location: 'Chandigarh, India',
    profession: 'Business Owner',
    education: 'MBA',
    income: '40-50 LPA',
    bio: 'Family-oriented person who loves food and fitness. Seeking someone who can balance work and life beautifully. I am energetic and love hosting friends and family.',
    imageUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&q=80&w=800&h=1000',
    secondaryImages: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    isPremium: false,
    membershipLevel: MembershipLevel.FREE,
    verificationStatus: VerificationStatus.PENDING,
    matchScore: 82,
    familyDetails: {
      fatherStatus: 'Agriculturist',
      motherStatus: 'Homemaker',
      siblings: '1 Older Brother',
      familyType: 'Joint',
      familyValues: 'Traditional'
    },
    lifestyle: {
      diet: 'Non-Vegetarian',
      drinking: 'Occasionally',
      smoking: 'No',
      hobbies: ['Gymming', 'Agriculture', 'Driving'],
      communicationStyle: 'Jovial and open-book, values straightforwardness.',
      lifeGoals: 'To expand the family logistics empire across Asia while keeping family bonds strong.'
    },
    physicalAttributes: {
      height: "6'1\"",
      weight: "88 kg",
      bodyType: "Heavy",
      complexion: "Fair"
    },
    professionalDetails: {
      college: "ISB Hyderabad",
      companyName: "Singh Logistics",
      designation: "Managing Director"
    }
  },
  {
    id: '5',
    fullName: 'Ananya Iyer',
    email: 'ananya.iyer@example.com',
    phoneNumber: '+919876543214',
    role: UserRole.CUSTOMER,
    age: 25,
    gender: Gender.FEMALE,
    religion: Religion.HINDU,
    community: 'Iyer',
    motherTongue: 'Tamil',
    location: 'Chennai, India',
    profession: 'Data Analyst',
    education: 'M.Sc Statistics',
    income: '10-12 LPA',
    bio: 'Enjoying life one day at a time. Looking for an honest companion with whom I can share my love for carnatic music and analytical thinking.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800&h=1000',
    secondaryImages: [
      'https://images.unsplash.com/photo-1589156226687-448abd69f9a2?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    isPremium: true,
    membershipLevel: MembershipLevel.PREMIUM,
    verificationStatus: VerificationStatus.PHOTO_VERIFIED,
    matchScore: 95,
    familyDetails: {
      fatherStatus: 'Software Consultant',
      motherStatus: 'Bank Manager',
      siblings: '1 Brother',
      familyType: 'Nuclear',
      familyValues: 'Moderate'
    },
    lifestyle: {
      diet: 'Eggetarian',
      drinking: 'No',
      smoking: 'No',
      hobbies: ['Carnatic Music', 'Reading', 'Stargazing'],
      communicationStyle: 'Reflective and thoughtful, values clarity and intellectual depth.',
      lifeGoals: 'To contribute significantly to AI ethics research and travel the world to attend music festivals.'
    },
    physicalAttributes: {
      height: "5'3\"",
      weight: "52 kg",
      bodyType: "Slim",
      complexion: "Fair"
    },
    professionalDetails: {
      college: "Madras Christian College",
      companyName: "TCS Research",
      designation: "Data Scientist"
    }
  }
];

export interface User {
  userId: string;
  walletAddress: string;
  username: string;
  profilePicUrl?: string;
  createdCoursesIds: string[];
  earnedCredentialsIds: string[];
  tokenBalance: number;
}

export interface Course {
  courseId: string;
  title: string;
  description: string;
  creatorId: string;
  contentUrl?: string;
  tokenPrice: number;
  nftMetadataUrl?: string;
  modules: Module[];
  enrolledUsers: string[];
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  thumbnail?: string;
}

export interface Module {
  moduleId: string;
  courseId: string;
  title: string;
  contentType: 'video' | 'text' | 'quiz' | 'interactive';
  contentData: any;
  order: number;
  completed?: boolean;
}

export interface Credential {
  credentialId: string;
  userId: string;
  courseId: string;
  issueDate: string;
  metadataUrl?: string;
  isOnChain: boolean;
  courseName: string;
  issuer: string;
}

export interface NFT {
  nftId: string;
  courseId: string;
  ownerId: string;
  tokenId: string;
  contractAddress: string;
  metadataUrl: string;
}

export interface LearningProgress {
  courseId: string;
  userId: string;
  completedModules: string[];
  currentModule: number;
  progressPercentage: number;
  lastAccessed: string;
}
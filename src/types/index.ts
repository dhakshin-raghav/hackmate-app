export interface User {
  id: string;
  name: string;
  email: string;
  college: string;
  graduationYear: number;
  major: string;
  avatar?: string;
  bio?: string;
  skills: string[];
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Hackathon {
  id: string;
  title: string;
  platform: string;
  platformLogo?: string;
  description: string;
  startDate: string;
  endDate: string;
  prize: number;
  location: 'Online' | 'Hybrid' | 'In-person';
  locationCity?: string;
  themes: string[];
  eligibility: string[];
  status: 'Upcoming' | 'Live' | 'Ended';
  externalUrl: string;
  isBookmarked?: boolean;
  schedule?: ScheduleItem[];
}

export interface ScheduleItem {
  time: string;
  event: string;
  description?: string;
}

export interface TeammateRequest {
  id: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  hackathonId: string;
  hackathon: Hackathon;
  requiredSkills: string[];
  preferredSkills: string[];
  teamSize: number;
  currentTeamSize: number;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  deadline: string;
  postedDate: string;
  interestedUsers: string[];
  status: 'Open' | 'Filled' | 'Closed';
}

export interface Team {
  id: string;
  name: string;
  hackathonId: string;
  hackathon: Hackathon;
  members: User[];
  description: string;
  techStack: string[];
  status: 'Forming' | 'Formed' | 'Competing' | 'Completed';
  createdDate: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'Code' | 'Design' | 'Document' | 'Video';
  authorId: string;
  author: User;
  category: string;
  tags: string[];
  fileUrl?: string;
  githubUrl?: string;
  upvotes: number;
  downvotes: number;
  commentCount: number;
  uploadDate: string;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
}

export interface Notification {
  id: string;
  userId: string;
  type: 'teammate_request' | 'team_invite' | 'hackathon_reminder' | 'message';
  title: string;
  message: string;
  data?: any;
  read: boolean;
  createdAt: string;
}
export type ApiResponse<T> = {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
};

export type AuthUser = {
  _id?: string;
  id?: string;
  email: string;
  name?: string;
  username?: string;
  phone?: string;
  level?: string;
  profilePicture?: string;
  bio?: string;
  skills?: string[];
  socialLinks?: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  previousProjects?: Array<{
    title: string;
    description?: string;
    link?: string;
    techStack?: string[];
    completedAt?: string | null;
  }>;
  clg?: string;
  year?: number;
  isProfileComplete?: boolean;
  stats?: Record<string, unknown>;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
};

export type LoginSuccess = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
};

export type HackathonCard = {
  id: string;
  source: 'unstop' | 'devpost' | 'other';
  sourceId: string | number;
  title: string;
  url: string | null;
  thumbnailUrl: string | null;
  organization: string | null;
  location: string | null;
  mode: string | null;
  status: string | null;
  deadlineText: string | null;
  datesText: string | null;
  registrationsCount: number;
  prizeAmount: string | null;
  themes: string[];
  sourceData: Record<string, unknown>;
};

export type HackathonsListResponse = {
  page: number;
  items: HackathonCard[];
  meta: {
    mergedCount: number;
    unstop: {
      requestedPerPage: number;
      returnedCount: number;
      total: number | null;
    };
    devpost: {
      requestedPerPage: number;
      returnedCount: number;
      total: number | null;
    };
  };
  sourceErrors: {
    unstop: string | null;
    devpost: string | null;
  };
  sourceUrls: {
    unstop: string;
    devpost: string;
  };
};

export type Bookmark = {
  source: 'unstop' | 'devpost' | 'other';
  sourceId: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  organization: string;
  bookmarkedAt: string;
};

export type Team = {
  _id: string;
  hackathon: {
    source: 'unstop' | 'devpost' | 'other';
    hackathonId: string;
    title: string;
    url?: string | null;
    deadlineText?: string | null;
  };
  college: string;
  name: string;
  description?: string;
  requirements?: string;
  maxMembers: number;
  leader: any;
  members: any[];
  tags: string[];
  openForRequests: boolean;
};

export type TeamJoinRequest = {
  _id: string;
  team: string | Team;
  requester: any;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  respondedBy?: string | null;
  respondedAt?: string | null;
};

export type TeamChatParticipant = {
  _id?: string;
  id?: string;
  name?: string;
  username?: string;
  profilePicture?: string | null;
  clg?: string | null;
  year?: number | null;
};

export type TeamChatMessage = {
  _id: string;
  team: string | Team;
  sender?: TeamChatParticipant;
  senderId?: string;
  message?: string;
  text?: string;
  createdAt: string;
  updatedAt?: string;
};

export type TeamChatMessagesResponse = {
  teamId: string;
  items?: TeamChatMessage[];
  messages?: TeamChatMessage[];
  page?: number;
  limit?: number;
  offset?: number;
  total?: number;
  hasNextPage?: boolean;
  latestAt?: string | null;
  since?: string | null;
};

export type Resource = {
  _id: string;
  title: string;
  description: string;
  url: string;
  tags: string[];
  createdBy: any;
  likes: any[];
  comments: Array<{
    _id: string;
    user: any;
    text: string;
    createdAt: string;
  }>;
  createdAt: string;
  updatedAt: string;
};

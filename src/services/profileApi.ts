import { AuthUser } from '../types/api';
import { apiRequest } from './apiClient';

export const profileApi = {
  me: () => apiRequest<AuthUser>('/api/profile/me', { auth: true }),

  stats: () => apiRequest<Record<string, unknown>>('/api/profile/stats', { auth: true }),

  update: (payload: {
    name?: string;
    username?: string;
    phone?: string;
    level?: string;
    clg?: string;
    year?: number;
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
  }) => apiRequest<AuthUser>('/api/profile/me', { method: 'PUT', auth: true, body: payload }),
};

import { Team, TeamChatMessage, TeamChatMessagesResponse, TeamJoinRequest } from '../types/api';
import { apiRequest } from './apiClient';

const buildQuery = (params: Record<string, string | number | undefined | null>) => {
  const entries: string[] = [];

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return;
    }

    entries.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  });

  return entries.join('&');
};

export const teamsApi = {
  create: (payload: {
    name: string;
    description?: string;
    requirements?: string;
    maxMembers?: number;
    tags?: string[];
    openForRequests?: boolean;
    hackathon: {
      source: 'unstop' | 'devpost' | 'other';
      hackathonId: string;
      title: string;
      url?: string;
      deadlineText?: string;
    };
  }) => apiRequest<Team>('/api/teams', { method: 'POST', auth: true, body: payload }),

  discover: (params: {
    source: string;
    hackathonId: string;
    page?: number;
    limit?: number;
  }) => {
    const search = buildQuery({
      source: params.source,
      hackathonId: params.hackathonId,
      page: params.page,
      limit: params.limit,
    });

    return apiRequest<{
      items: Team[];
      page: number;
      limit: number;
      total: number;
      hasNextPage: boolean;
    }>(`/api/teams/discover?${search}`, { auth: true });
  },

  detail: (teamId: string) => apiRequest<Team>(`/api/teams/${teamId}`, { auth: true }),

  update: (
    teamId: string,
    payload: {
      name?: string;
      description?: string;
      requirements?: string;
      maxMembers?: number;
      tags?: string[];
      openForRequests?: boolean;
    }
  ) => apiRequest<Team>(`/api/teams/${teamId}`, { method: 'PATCH', auth: true, body: payload }),

  remove: (teamId: string) =>
    apiRequest<{ teamId: string }>(`/api/teams/${teamId}`, { method: 'DELETE', auth: true }),

  removeMember: (teamId: string, memberId: string) =>
    apiRequest<Team>(`/api/teams/${teamId}/members/${memberId}`, {
      method: 'DELETE',
      auth: true,
    }),

  createJoinRequest: (teamId: string, message: string) =>
    apiRequest<TeamJoinRequest>(`/api/teams/${teamId}/requests`, {
      method: 'POST',
      auth: true,
      body: { message },
    }),

  listJoinRequests: (teamId: string, status: 'pending' | 'accepted' | 'rejected' = 'pending') =>
    apiRequest<{ teamId: string; status: string; requests: TeamJoinRequest[] }>(
      `/api/teams/${teamId}/requests?status=${status}`,
      { auth: true }
    ),

  reviewJoinRequest: (requestId: string, action: 'accept' | 'reject') =>
    apiRequest<TeamJoinRequest>(`/api/teams/requests/${requestId}`, {
      method: 'PATCH',
      auth: true,
      body: { action },
    }),

  listChatMessages: (teamId: string, params: { limit?: number; offset?: number } = {}) => {
    const search = buildQuery({
      limit: params.limit,
      offset: params.offset,
    });

    return apiRequest<TeamChatMessagesResponse>(
      `/api/teams/${teamId}/chat${search ? `?${search}` : ''}`,
      { auth: true }
    );
  },

  recentChatMessages: (teamId: string, since?: string | null) => {
    const search = buildQuery({ since: since ?? undefined });

    return apiRequest<TeamChatMessagesResponse>(
      `/api/teams/${teamId}/chat/recent${search ? `?${search}` : ''}`,
      { auth: true }
    );
  },

  sendChatMessage: (teamId: string, message: string) =>
    apiRequest<TeamChatMessage>(`/api/teams/${teamId}/chat`, {
      method: 'POST',
      auth: true,
      body: { text: message },
    }),

  deleteChatMessage: (teamId: string, messageId: string) =>
    apiRequest<{ messageId: string }>(`/api/teams/${teamId}/chat/${messageId}`, {
      method: 'DELETE',
      auth: true,
    }),
};

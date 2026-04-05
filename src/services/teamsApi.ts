import { Team, TeamJoinRequest } from '../types/api';
import { apiRequest } from './apiClient';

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
    const search = new URLSearchParams({
      source: params.source,
      hackathonId: params.hackathonId,
      ...(params.page ? { page: String(params.page) } : {}),
      ...(params.limit ? { limit: String(params.limit) } : {}),
    }).toString();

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
};

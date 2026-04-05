import { Resource } from '../types/api';
import { apiRequest } from './apiClient';

export const resourcesApi = {
  list: (params?: { page?: number; limit?: number; tag?: string; search?: string }) => {
    const search = new URLSearchParams({
      ...(params?.page ? { page: String(params.page) } : {}),
      ...(params?.limit ? { limit: String(params.limit) } : {}),
      ...(params?.tag ? { tag: params.tag } : {}),
      ...(params?.search ? { search: params.search } : {}),
    }).toString();

    return apiRequest<{ items: Resource[]; page: number; limit: number; total: number; hasNextPage: boolean }>(
      `/api/resources${search ? `?${search}` : ''}`
    );
  },

  detail: (resourceId: string) => apiRequest<Resource>(`/api/resources/${resourceId}`),

  create: (payload: { title: string; description: string; url: string; tags: string[] }) =>
    apiRequest<Resource>('/api/resources', {
      method: 'POST',
      auth: true,
      body: payload,
    }),

  update: (
    resourceId: string,
    payload: { title?: string; description?: string; url?: string; tags?: string[] }
  ) =>
    apiRequest<Resource>(`/api/resources/${resourceId}`, {
      method: 'PATCH',
      auth: true,
      body: payload,
    }),

  toggleLike: (resourceId: string) =>
    apiRequest<{ liked: boolean; likesCount: number }>(`/api/resources/${resourceId}/likes`, {
      method: 'POST',
      auth: true,
    }),

  addComment: (resourceId: string, text: string) =>
    apiRequest<Resource>(`/api/resources/${resourceId}/comments`, {
      method: 'POST',
      auth: true,
      body: { text },
    }),
};

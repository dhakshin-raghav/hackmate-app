import { Bookmark, HackathonsListResponse } from '../types/api';
import { apiRequest } from './apiClient';

type QueryPrimitive = string | number | boolean;
type QueryValue = QueryPrimitive | QueryPrimitive[] | null | undefined;

function buildQuery(params?: Record<string, QueryValue>) {
  if (!params) return '';

  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;

    if (Array.isArray(value)) {
      value.forEach((item) => {
        search.append(key, String(item));
      });
      return;
    }

    search.append(key, String(value));
  });

  const query = search.toString();
  return query ? `?${query}` : '';
}

export const hackathonsApi = {
  list: (params?: Record<string, QueryValue>) => {
    const query = buildQuery(params);
    return apiRequest<HackathonsListResponse>(`/api/hackathons${query}`);
  },

  bookmarks: () =>
    apiRequest<{ items: Bookmark[] }>('/api/hackathons/bookmarks', {
      auth: true,
    }),

  addBookmark: (payload: {
    source: 'unstop' | 'devpost' | 'other';
    sourceId: string;
    title: string;
    url: string;
    thumbnailUrl?: string;
    organization?: string;
  }) =>
    apiRequest<{ items: Bookmark[] }>('/api/hackathons/bookmarks', {
      method: 'POST',
      auth: true,
      body: payload,
    }),

  removeBookmark: (payload: { source: string; sourceId: string }) =>
    apiRequest<{ items: Bookmark[] }>('/api/hackathons/bookmarks', {
      method: 'DELETE',
      auth: true,
      body: payload,
    }),
};

import type { ContentResponse, LeadRequest, LeadResponse } from '../types';

const EXTERNAL_API = import.meta.env.VITE_API_URL as string | undefined;
const API_BASE = EXTERNAL_API ? `${EXTERNAL_API}/api` : '/api';

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error ${response.status}: ${errorText}`);
  }

  return response.json();
}

export async function getContent(): Promise<ContentResponse> {
  return fetchAPI<ContentResponse>('/content');
}

export async function submitLead(data: LeadRequest): Promise<LeadResponse> {
  return fetchAPI<LeadResponse>('/lead', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
import { config } from './config';

/**
 * API service layer.
 *
 * Every backend call in the app goes through this module so that
 * error handling, base URL and future auth headers live in one place.
 * In Phase 1 the backend is not connected yet, so calls fail with a
 * clear `BackendNotConfiguredError` that the UI surfaces gracefully.
 */

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export class BackendNotConfiguredError extends Error {
  constructor() {
    super(
      'The backend service is not connected yet. Accounts and data features arrive in a later phase.'
    );
    this.name = 'BackendNotConfiguredError';
  }
}

async function request(path, options = {}) {
  if (!config.apiBaseUrl) {
    throw new BackendNotConfiguredError();
  }

  let response;
  try {
    response = await fetch(`${config.apiBaseUrl}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new ApiError('Could not reach the server. Please check your connection and try again.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(data.message || 'Something went wrong. Please try again.', response.status);
  }
  return data;
}

export const api = {
  login: (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  adminLogin: (credentials) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify(credentials) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  sendContactMessage: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
};

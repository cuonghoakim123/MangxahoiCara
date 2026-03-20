// Utility functions for API calls with authentication

export function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('cara_token');
  const headers: HeadersInit = {
    'Accept': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
}

export async function fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
  let token = localStorage.getItem('cara_token');
  
  // Validate token format (JWT should have 3 parts separated by dots)
  if (token && token.split('.').length !== 3) {
    console.error('⚠️ Invalid token format detected, clearing...');
    localStorage.removeItem('cara_token');
    localStorage.removeItem('cara_user');
    token = null;
  }
  
  console.log('🔐 fetchWithAuth:', { 
    url, 
    hasToken: !!token,
    tokenPreview: token ? `${token.substring(0, 20)}...` : 'none'
  });
  
  const headers: HeadersInit = {
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    console.warn('⚠️ No valid token found in localStorage');
  }

  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  });

  // If we get 401, clear the token
  if (response.status === 401) {
    console.log('🔒 Got 401, clearing token');
    localStorage.removeItem('cara_token');
    localStorage.removeItem('cara_user');
  }

  return response;
}

export async function fetchJSONWithAuth(url: string, options: RequestInit = {}): Promise<any> {
  const token = localStorage.getItem('cara_token');
  
  console.log('fetchJSONWithAuth - URL:', url);
  console.log('fetchJSONWithAuth - Token exists:', !!token);
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    console.warn('fetchJSONWithAuth - No token found in localStorage');
  }

  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  });

  console.log('fetchJSONWithAuth - Response status:', response.status);

  const data = await response.json().catch(() => ({ error: 'Request failed' }));

  if (!response.ok) {
    console.error('fetchJSONWithAuth - Error:', data);
    throw new Error(data.error || `HTTP ${response.status}`);
  }

  return data;
}

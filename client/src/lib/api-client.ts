// Helper function to make authenticated API calls
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  let token = localStorage.getItem('cara_token');
  
  // Validate token format (JWT should have 3 parts separated by dots)
  if (token && token.split('.').length !== 3) {
    console.error('Invalid token format detected, clearing...');
    localStorage.removeItem('cara_token');
    localStorage.removeItem('cara_user');
    token = null;
  }
  
  const headers = {
    ...options.headers,
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  });

  // If we get 401, clear the token
  if (response.status === 401) {
    localStorage.removeItem('cara_token');
    localStorage.removeItem('cara_user');
  }

  return response;
}

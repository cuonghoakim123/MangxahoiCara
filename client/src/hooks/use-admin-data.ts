import { useState, useEffect } from 'react';
import { fetchWithAuth, getAuthHeaders } from '@/lib/api-utils';

export function useAdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await fetchWithAuth('/api/admin/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      } else {
        console.error('Users API error:', res.status);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateUser = async (id: string, userData: any) => {
    const res = await fetchWithAuth(`/api/admin/users/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(userData),
    });
    if (res.ok) {
      await fetchUsers();
    }
    return res.ok;
  };

  const deleteUser = async (id: string) => {
    const res = await fetchWithAuth(`/api/admin/users/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await fetchUsers();
    }
    return res.ok;
  };

  return { users, loading, updateUser, deleteUser, refetch: fetchUsers };
}

export function useAdminArtworks() {
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchArtworks = async () => {
    try {
      // Add timestamp to prevent caching
      const timestamp = new Date().getTime();
      const res = await fetchWithAuth(`/api/admin/artworks?t=${timestamp}`);
      if (res.ok) {
        const data = await res.json();
        console.log('Fetched artworks:', data.length, 'items');
        console.log('Video artworks:', data.filter((a: any) => a.mediaType === 'video').length);
        setArtworks(data);
      } else {
        console.error('Artworks API error:', res.status);
      }
    } catch (error) {
      console.error('Error fetching artworks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  const createArtwork = async (artworkData: any) => {
    console.log('=== useAdminArtworks.createArtwork ===');
    console.log('Sending artwork data:', artworkData);
    console.log('Artist value:', artworkData.artist);
    console.log('Media Type:', artworkData.mediaType);
    console.log('=====================================');
    
    const res = await fetchWithAuth('/api/admin/artworks', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(artworkData),
    });
    
    if (res.ok) {
      console.log('Artwork created successfully, refetching...');
      // Add small delay to ensure DB commit
      await new Promise(resolve => setTimeout(resolve, 500));
      await fetchArtworks();
      console.log('Artworks refetched');
    } else {
      console.error('Failed to create artwork:', res.status);
    }
    return res.ok;
  };

  const updateArtwork = async (id: string, artworkData: any) => {
    const res = await fetchWithAuth(`/api/admin/artworks/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(artworkData),
    });
    if (res.ok) {
      await fetchArtworks();
    }
    return res.ok;
  };

  const deleteArtwork = async (id: string) => {
    const res = await fetchWithAuth(`/api/admin/artworks/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      await fetchArtworks();
    }
    return res.ok;
  };

  return { artworks, loading, createArtwork, updateArtwork, deleteArtwork, refetch: fetchArtworks };
}

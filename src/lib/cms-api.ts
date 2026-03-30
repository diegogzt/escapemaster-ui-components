export interface CMSSearchParams {
  limit?: number;
  offset?: number;
  city?: string;
  theme?: string;
  sortBy?: 'rating' | 'price' | 'newest';
}

export interface CMSRoom {
  id: string;
  name: string;
  city: string;
  players_min: number;
  players_max: number;
  duration: number;
  difficulty: number;
  price_min: number;
  images: string[];
  rating: number;
  reviews_count: number;
  themes: { theme: { name: string; slug: string } }[];
  pricing_model: 'per_person' | 'per_booking';
  description?: string;
  lat?: number;
  lng?: number;
}

export interface CMSRoomsResponse {
  rooms: CMSRoom[];
  total: number;
}

export async function fetchCMSRooms(
  apiBaseUrl: string,
  params: CMSSearchParams = {}
): Promise<CMSRoomsResponse> {
  try {
    const searchParams = new URLSearchParams();
    if (params.limit) searchParams.set('limit', String(params.limit));
    if (params.offset) searchParams.set('offset', String(params.offset));
    if (params.city) searchParams.set('city', params.city);
    if (params.theme) searchParams.set('theme', params.theme);
    if (params.sortBy) searchParams.set('sortBy', params.sortBy);

    const url = `${apiBaseUrl}/api/cms/rooms?${searchParams.toString()}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('[cms-api] fetchCMSRooms error:', error);
    return { rooms: [], total: 0 };
  }
}

export async function fetchCMSNearbyRooms(
  apiBaseUrl: string,
  city: string,
  limit = 12
): Promise<CMSRoom[]> {
  try {
    const url = `${apiBaseUrl}/api/rooms/nearby?city=${encodeURIComponent(city)}&limit=${limit}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data.rooms || [];
  } catch (error) {
    console.error('[cms-api] fetchCMSNearbyRooms error:', error);
    return [];
  }
}

export async function fetchCMSSearchRooms(
  apiBaseUrl: string,
  params: {
    city?: string;
    theme?: string;
    limit?: number;
    offset?: number;
  } = {}
): Promise<CMSRoom[]> {
  try {
    const searchParams = new URLSearchParams();
    if (params.city) searchParams.set('city', params.city);
    if (params.theme) searchParams.set('theme', params.theme);
    if (params.limit) searchParams.set('limit', String(params.limit));
    if (params.offset) searchParams.set('offset', String(params.offset));

    const url = `${apiBaseUrl}/api/search/rooms?${searchParams.toString()}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const data = await response.json();
    return data.rooms || data.results || [];
  } catch (error) {
    console.error('[cms-api] fetchCMSSearchRooms error:', error);
    return [];
  }
}

export function getDefaultRoomImage(roomId: string): string {
  const colors = ['0097b2', '4db8a8', 'f39c12', '0d3d34'];
  const color = colors[Math.abs(roomId.charCodeAt(0)) % colors.length];
  return `https://placehold.co/600x400/${color}/ffffff?text=Escape+Room`;
}
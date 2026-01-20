import axios from 'axios';
import { InstagramProfile, InstagramSearchResult } from '../types/instagram';
import API_CONFIG from '../config/api.config';

interface InstagramApiResponse {
  data: InstagramSearchResult;
  status: string;
  message?: string;
  error?: string;
}

class InstagramService {
  private axiosInstance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
      'x-rapidapi-key': API_CONFIG.RAPID_API_KEY,
      'x-rapidapi-host': API_CONFIG.RAPID_API_HOST,
      'Content-Type': 'application/json'
    }
  });
  async searchProfile(username: string): Promise<{ profile: InstagramProfile; posts: any[] }> {
    try {
      const response = await this.axiosInstance.get<InstagramApiResponse>('/user', {
        params: { 
          username,
          depth: '1',  // Only fetch basic profile info
          count: '12'  // Number of posts to fetch
        }
      });
      
      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
      }
      
      if (response.data.status !== 'success') {
        throw new Error(`API returned error: ${response.data.message || 'Unknown error'}`);
      }
      
      return {
        profile: this.mapToInstagramProfile(response.data.data),
        posts: response.data.data.posts || []
      };
    } catch (error) {
      console.error('Error fetching Instagram profile:', error);
      throw new Error('Failed to fetch Instagram profile. Please try again later.');
    }
  }

  async getProfile(userId: string): Promise<InstagramProfile> {
    try {
      const response = await this.axiosInstance.get<InstagramApiResponse>('/profile', {
        params: { user_id: userId }
      });
      
      if (response.data.status !== 'success') {
        throw new Error('Failed to fetch profile');
      }
      
      return this.mapToInstagramProfile(response.data.data);
    } catch (error) {
      console.error('Error fetching Instagram profile:', error);
      throw new Error('Failed to fetch Instagram profile. Please try again later.');
    }
  }

  private mapToInstagramProfile(data: any): InstagramProfile {
    return {
      id: data.id || '',
      username: data.username || '',
      full_name: data.full_name || '',
      biography: data.biography || '',
      external_url: data.external_url || '',
      is_verified: data.is_verified || false,
      is_private: data.is_private || false,
      is_business: data.is_business || false,
      profile_pic_url: data.profile_pic_url || '',
      media_count: data.media_count || 0,
      follower_count: data.follower_count || 0,
      following_count: data.following_count || 0,
      website: data.website || '',
      avatar: data.profile_pic_url || '',
      avatar_hd: data.profile_pic_url_hd || data.profile_pic_url || '',
      followers: data.follower_count || 0,
      following: data.following_count || 0,
      posts: data.media_count || 0,
      name: data.full_name || ''
    };
  }
}

export default new InstagramService();

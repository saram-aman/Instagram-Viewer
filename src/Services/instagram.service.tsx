import axios from 'axios';
import { InstagramProfile, InstagramPost } from '../types/instagram';
import API_CONFIG from '../config/api.config';

interface ProfileResponse {
  user: {
    id: string;
    username: string;
    full_name: string;
    biography: string;
    profile_pic_url: string;
    profile_pic_url_hd: string;
    edge_followed_by: { count: number };
    edge_follow: { count: number };
    edge_owner_to_timeline_media: {
      count: number;
      page_info: {
        has_next_page: boolean;
        end_cursor: string | null;
      };
      edges: Array<{
        node: InstagramPost;
      }>;
    };
    is_verified: boolean;
    is_private: boolean;
    external_url?: string;
  };
}

interface PostsResponse {
  items: InstagramPost[];
  more_available: boolean;
  next_max_id?: string;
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

  async searchProfile(username: string): Promise<{ profile: InstagramProfile; posts: InstagramPost[] }> {
    try {
      // Get profile data
      const profileResponse = await this.axiosInstance.post<{ result: ProfileResponse['user'] }>('/profile', {
        username
      });

      if (profileResponse.status !== 200) {
        throw new Error(`API Error: ${profileResponse.status} - ${JSON.stringify(profileResponse.data)}`);
      }

      const profileData = profileResponse.data.result;
      
      if (!profileData) {
        throw new Error('No profile data found in response');
      }

      // Get posts
      const postsResponse = await this.getUserPosts(username);

      return {
        profile: this.mapToInstagramProfile(profileData),
        posts: postsResponse.items || []
      };
    } catch (error) {
      console.error('Error fetching Instagram profile:', error);
      throw new Error('Failed to fetch Instagram profile. Please try again later.');
    }
  }

  private async getUserPosts(username: string, maxId = ''): Promise<PostsResponse> {
    try {
      const response = await this.axiosInstance.post<{ result: { items: InstagramPost[] } }>('/posts', {
        username,
        maxId
      });

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(response.data)}`);
      }

      // Return the posts from result or an empty array if not available
      return {
        items: response.data.result?.items || [],
        more_available: false
      };
    } catch (error) {
      console.error('Error fetching Instagram posts:', error);
      return { items: [], more_available: false };
    }
  }

  async getProfile(username: string): Promise<InstagramProfile> {
    try {
      const response = await this.axiosInstance.post<{ result: ProfileResponse['user'] }>('/profile', {
        username
      });

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(response.data)}`);
      }

      if (!response.data.result) {
        throw new Error('No profile data found in response');
      }

      return this.mapToInstagramProfile(response.data.result);
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw new Error('Failed to fetch profile');
    }
  }

  private mapToInstagramProfile(data: any): InstagramProfile {
    return {
      id: data.id,
      username: data.username,
      name: data.full_name || data.username,
      full_name: data.full_name || data.username,
      avatar: data.profile_pic_url,
      avatar_hd: data.profile_pic_url_hd || data.profile_pic_url,
      biography: data.biography || '',
      followers: data.edge_followed_by?.count || data.followers || 0,
      following: data.edge_follow?.count || data.following || 0,
      posts: data.edge_owner_to_timeline_media?.count || data.media_count || 0,
      is_private: data.is_private || false,
      is_verified: data.is_verified || false,
      is_business: data.is_business || false,
      website: data.external_url || data.website || '',
      external_url: data.external_url || data.website || '',
      media_count: data.edge_owner_to_timeline_media?.count || data.media_count || 0,
      follower_count: data.edge_followed_by?.count || data.followers || 0,
      following_count: data.edge_follow?.count || data.following || 0,
      profile_pic_url: data.profile_pic_url,
      edge_owner_to_timeline_media: data.edge_owner_to_timeline_media || {
        count: data.media_count || 0,
        page_info: {
          has_next_page: false,
          end_cursor: null
        },
        edges: data.edge_owner_to_timeline_media?.edges || []
      },
      edge_followed_by: data.edge_followed_by || { count: data.followers || 0 },
      edge_follow: data.edge_follow || { count: data.following || 0 },
      // Add these fields to support reels, highlights, and tags
      edge_felix_video_timeline: data.edge_felix_video_timeline || {
        count: 0,
        page_info: { has_next_page: false, end_cursor: null },
        edges: []
      },
      edge_highlight_reels: data.edge_highlight_reels || {
        count: 0,
        edges: []
      },
      edge_web_discover_media: data.edge_web_discover_media || {
        count: 0,
        edges: []
      }
    };
  }
}

export default new InstagramService();

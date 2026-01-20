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
    // Helper function to map posts
    const mapPosts = (edges: any[] = []) => {
      return edges.map(edge => ({
        node: {
          id: edge.node?.id || '',
          shortcode: edge.node?.shortcode || '',
          display_url: edge.node?.display_url || edge.node?.thumbnail_src || '',
          thumbnail_src: edge.node?.thumbnail_src || edge.node?.display_url || '',
          is_video: edge.node?.is_video || false,
          video_url: edge.node?.video_url || '',
          video_view_count: edge.node?.video_view_count || 0,
          edge_media_preview_like: {
            count: edge.node?.edge_media_preview_like?.count || 0
          },
          edge_media_to_comment: {
            count: edge.node?.edge_media_to_comment?.count || 0
          },
          edge_media_to_caption: {
            edges: edge.node?.edge_media_to_caption?.edges || []
          },
          taken_at_timestamp: edge.node.taken_at_timestamp || 0,
          owner: {
            id: edge.node.owner?.id || data.id,
            username: edge.node.owner?.username || data.username,
            profile_pic_url: edge.node.owner?.profile_pic_url || data.profile_pic_url
          },
          permalink: edge.node.permalink || `https://instagram.com/p/${edge.node.shortcode || ''}`
        }
      }));
    };

    return {
      id: data.id,
      username: data.username,
      name: data.full_name || data.username,
      avatar: data.profile_pic_url || '',
      avatar_hd: data.profile_pic_url_hd || data.profile_pic_url || '',
      followers: data.edge_followed_by?.count || 0,
      following: data.edge_follow?.count || 0,
      posts: data.edge_owner_to_timeline_media?.count || 0,
      is_business: false,
      is_private: data.is_private || false,
      is_verified: data.is_verified || false,
      profile_pic_url: data.profile_pic_url || '',
      profile_pic_url_hd: data.profile_pic_url_hd || data.profile_pic_url || '',
      media_count: data.edge_owner_to_timeline_media?.count || 0,
      follower_count: data.edge_followed_by?.count || 0,
      following_count: data.edge_follow?.count || 0,
      full_name: data.full_name || data.username,
      biography: data.biography || '',
      external_url: data.external_url || '',
      edge_followed_by: {
        count: data.edge_followed_by?.count || 0
      },
      edge_follow: {
        count: data.edge_follow?.count || 0
      },
      edge_owner_to_timeline_media: {
        count: data.edge_owner_to_timeline_media?.count || 0,
        page_info: data.edge_owner_to_timeline_media?.page_info || { 
          has_next_page: false, 
          end_cursor: null 
        },
        edges: mapPosts(data.edge_owner_to_timeline_media?.edges || [])
      }
    };
  }
}

export default new InstagramService();

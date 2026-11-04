import axios from 'axios';
import { InstagramProfile, InstagramPost, InstagramStory, InstagramHighlight } from '../types/instagram';
import API_CONFIG from '../config/api.config';

interface SocialCrawlResponse<T> {
  data: T;
  credits: number;
  balance: number;
  _warnings?: string[];
}

interface SocialCrawlProfile {
  id: string;
  username: string;
  full_name: string;
  biography: string;
  profile_pic_url: string;
  is_verified: boolean;
  is_private: boolean;
  external_url?: string;
  follower_count: number;
  following_count: number;
  media_count: number;
  ext?: {
    country?: string;
    account_created?: string;
  };
}

interface SocialCrawlPost {
  id: string;
  url: string;
  shortcode: string;
  caption?: string;
  media_type: 'image' | 'video' | 'carousel';
  display_url: string;
  video_url?: string;
  thumbnail_url?: string;
  like_count: number;
  comment_count: number;
  view_count?: number;
  taken_at: string;
  ext?: {
    author_id: string;
    author_username: string;
    author_profile_pic_url: string;
    location?: {
      id: string;
      name: string;
      lat: number;
      lng: number;
    };
    usertags?: string[];
    hashtags?: string[];
    top_comments?: Array<{
      id: string;
      text: string;
      username: string;
      likes: number;
      published_at: string;
    }>;
    media?: Array<{
      type: string;
      url: string;
      width: number;
      height: number;
    }>;
  };
}

interface SocialCrawlStory {
  id: string;
  user_id: string;
  username: string;
  profile_pic_url: string;
  media_type: 'image' | 'video';
  display_url: string;
  video_url?: string;
  taken_at: string;
  expires_at: string;
}

interface SocialCrawlHighlight {
  id: string;
  title: string;
  cover_url: string;
  user_id: string;
  username: string;
  created_at: string;
  media_count: number;
}

interface SocialCrawlFollower {
  id: string;
  username: string;
  full_name: string;
  profile_pic_url: string;
  is_private: boolean;
  is_verified: boolean;
  follower_count?: number;
}

interface SocialCrawlComment {
  id: string;
  text: string;
  username: string;
  profile_pic_url: string;
  likes: number;
  published_at: string;
  replies?: SocialCrawlComment[];
}

interface SocialCrawlHashtag {
  name: string;
  media_count: number;
  profile_pic_url?: string;
}

interface SocialCrawlLocation {
  id: string;
  name: string;
  address?: string;
  lat?: number;
  lng?: number;
}

class InstagramService {
  private axiosInstance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
      'x-api-key': API_CONFIG.SOCIALCRAWL_API_KEY,
      'Content-Type': 'application/json'
    }
  });

  async searchProfile(username: string): Promise<{ profile: InstagramProfile; posts: InstagramPost[] }> {
    try {
      if (!API_CONFIG.SOCIALCRAWL_API_KEY) {
        throw new Error('SocialCrawl API key is not configured. Please add SOCIALCRAWL_API_KEY to your .env file and restart the development server.');
      }

      // Get profile data
      const profileResponse = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlProfile>>(
        '/profile',
        { params: { handle: username } }
      );

      if (profileResponse.status !== 200) {
        throw new Error(`API Error: ${profileResponse.status} - ${JSON.stringify(profileResponse.data)}`);
      }

      const profileData = profileResponse.data.data;
      
      if (!profileData) {
        throw new Error('No profile data found in response');
      }

      // Get posts
      const postsResponse = await this.getUserPosts(username);

      return {
        profile: this.mapToInstagramProfile(profileData),
        posts: postsResponse
      };
    } catch (error) {
      console.error('Error fetching Instagram profile:', error);
      throw new Error('Failed to fetch Instagram profile. Please try again later.');
    }
  }

  private async getUserPosts(username: string, cursor = ''): Promise<InstagramPost[]> {
    try {
      const params: any = { handle: username };
      if (cursor) params.next_max_id = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/profile/posts',
        { params }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(response.data)}`);
      }

      const posts = response.data.data || [];
      return posts.map(post => this.mapToInstagramPost(post, username));
    } catch (error) {
      console.error('Error fetching Instagram posts:', error);
      return [];
    }
  }

  async getStories(username: string): Promise<InstagramStory[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlStory[]>>(
        '/stories',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        return [];
      }

      const stories = response.data.data || [];
      return stories.map(story => this.mapToInstagramStory(story));
    } catch (error) {
      console.error('Error fetching Instagram stories:', error);
      return [];
    }
  }

  async getHighlights(username: string): Promise<InstagramHighlight[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlHighlight[]>>(
        '/highlights',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        return [];
      }

      const highlights = response.data.data || [];
      return highlights.map(highlight => this.mapToInstagramHighlight(highlight));
    } catch (error) {
      console.error('Error fetching Instagram highlights:', error);
      return [];
    }
  }

  // Account Endpoints
  async getBasicProfile(userId: string): Promise<Partial<InstagramProfile>> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlProfile>>(
        '/basic-profile',
        { params: { userId } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = response.data.data;
      return {
        id: data.id,
        username: data.username,
        full_name: data.full_name,
        profile_pic_url: data.profile_pic_url
      };
    } catch (error) {
      console.error('Error fetching basic profile:', error);
      throw new Error('Failed to fetch basic profile');
    }
  }

  async getProfileFull(username: string, posts = 25, include?: string): Promise<{ profile: InstagramProfile; posts: InstagramPost[] }> {
    try {
      const params: any = { handle: username, posts };
      if (include) params.include = include;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ profile: SocialCrawlProfile; posts: SocialCrawlPost[] }>>(
        '/profile/full',
        { params }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = response.data.data;
      return {
        profile: this.mapToInstagramProfile(data.profile),
        posts: data.posts.map(post => this.mapToInstagramPost(post, username))
      };
    } catch (error) {
      console.error('Error fetching full profile:', error);
      throw new Error('Failed to fetch full profile');
    }
  }

  async getEngagement(username: string): Promise<any> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<any>>(
        '/engagement',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching engagement:', error);
      throw new Error('Failed to fetch engagement');
    }
  }

  async getFollowers(username: string, cursor = ''): Promise<{ followers: SocialCrawlFollower[]; nextCursor?: string }> {
    try {
      const params: any = { handle: username };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ followers: SocialCrawlFollower[]; next_cursor?: string }>>(
        '/followers',
        { params }
      );

      if (response.status !== 200) {
        return { followers: [] };
      }

      return {
        followers: response.data.data.followers || [],
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error fetching followers:', error);
      return { followers: [] };
    }
  }

  async getFollowing(username: string, cursor = ''): Promise<{ following: SocialCrawlFollower[]; nextCursor?: string }> {
    try {
      const params: any = { handle: username };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ following: SocialCrawlFollower[]; next_cursor?: string }>>(
        '/following',
        { params }
      );

      if (response.status !== 200) {
        return { following: [] };
      }

      return {
        following: response.data.data.following || [],
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error fetching following:', error);
      return { following: [] };
    }
  }

  async getSimilarAccounts(username: string): Promise<SocialCrawlFollower[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlFollower[]>>(
        '/similar',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching similar accounts:', error);
      return [];
    }
  }

  async getUserEmbed(username: string): Promise<string> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ embed: string }>>(
        '/user/embed',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data.embed;
    } catch (error) {
      console.error('Error fetching user embed:', error);
      throw new Error('Failed to fetch user embed');
    }
  }

  async getProfileCountry(userId: string): Promise<{ country?: string; account_created?: string }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ country?: string; account_created?: string }>>(
        '/profile/country',
        { params: { user_id: userId } }
      );

      if (response.status !== 200) {
        return {};
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching profile country:', error);
      return {};
    }
  }

  async getProfileAbout(username: string): Promise<any> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<any>>(
        '/profile/about',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching profile about:', error);
      throw new Error('Failed to fetch profile about');
    }
  }

  // Posts and Reels Endpoints
  async getProfileReels(username: string, cursor = ''): Promise<InstagramPost[]> {
    try {
      const params: any = { handle: username };
      if (cursor) params.max_id = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/profile/reels',
        { params }
      );

      if (response.status !== 200) {
        return [];
      }

      const reels = response.data.data || [];
      return reels.map(reel => this.mapToInstagramPost(reel, username));
    } catch (error) {
      console.error('Error fetching profile reels:', error);
      return [];
    }
  }

  async getProfilePostsFull(username: string, limit = 25): Promise<InstagramPost[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/profile/posts/full',
        { params: { handle: username, limit } }
      );

      if (response.status !== 200) {
        return [];
      }

      const posts = response.data.data || [];
      return posts.map(post => this.mapToInstagramPost(post, username));
    } catch (error) {
      console.error('Error fetching full posts:', error);
      return [];
    }
  }

  async getProfileReelsFull(username: string, limit = 25): Promise<InstagramPost[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/profile/reels/full',
        { params: { handle: username, limit } }
      );

      if (response.status !== 200) {
        return [];
      }

      const reels = response.data.data || [];
      return reels.map(reel => this.mapToInstagramPost(reel, username));
    } catch (error) {
      console.error('Error fetching full reels:', error);
      return [];
    }
  }

  async getPost(url: string, downloadMedia = false): Promise<InstagramPost> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost>>(
        '/post',
        { params: { url, download_media: downloadMedia.toString() } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      const post = response.data.data;
      return this.mapToInstagramPost(post, post.ext?.author_username || '');
    } catch (error) {
      console.error('Error fetching post:', error);
      throw new Error('Failed to fetch post');
    }
  }

  async getPostStats(url: string): Promise<{ shares?: number }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ shares?: number }>>(
        '/post/stats',
        { params: { url } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching post stats:', error);
      throw new Error('Failed to fetch post stats');
    }
  }

  async getPostLikers(url: string): Promise<SocialCrawlFollower[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlFollower[]>>(
        '/post/likers',
        { params: { url } }
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching post likers:', error);
      return [];
    }
  }

  async getMediaTranscript(url: string): Promise<{ transcript?: string }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ transcript?: string }>>(
        '/media/transcript',
        { params: { url } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching media transcript:', error);
      throw new Error('Failed to fetch media transcript');
    }
  }

  async getTaggedPosts(username: string, cursor = ''): Promise<InstagramPost[]> {
    try {
      const params: any = { handle: username };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/tagged',
        { params }
      );

      if (response.status !== 200) {
        return [];
      }

      const posts = response.data.data || [];
      return posts.map(post => this.mapToInstagramPost(post, username));
    } catch (error) {
      console.error('Error fetching tagged posts:', error);
      return [];
    }
  }

  // Comments Endpoints
  async getPostComments(url: string, sort = 'top', cursor = ''): Promise<{ comments: SocialCrawlComment[]; nextCursor?: string }> {
    try {
      const params: any = { url, sort };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ comments: SocialCrawlComment[]; next_cursor?: string }>>(
        '/post/comments',
        { params }
      );

      if (response.status !== 200) {
        return { comments: [] };
      }

      return {
        comments: response.data.data.comments || [],
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error fetching post comments:', error);
      return { comments: [] };
    }
  }

  async getCommentReplies(url: string, commentId: string, cursor = ''): Promise<{ replies: SocialCrawlComment[]; nextCursor?: string }> {
    try {
      const params: any = { url, comment_id: commentId };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ replies: SocialCrawlComment[]; next_cursor?: string }>>(
        '/post/comment/replies',
        { params }
      );

      if (response.status !== 200) {
        return { replies: [] };
      }

      return {
        replies: response.data.data.replies || [],
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error fetching comment replies:', error);
      return { replies: [] };
    }
  }

  async getComment(commentUrl: string, postUrl?: string, commentId?: string): Promise<SocialCrawlComment> {
    try {
      const params: any = { comment_url: commentUrl };
      if (postUrl) params.post_url = postUrl;
      if (commentId) params.comment_id = commentId;

      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlComment>>(
        '/comment',
        { params }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching comment:', error);
      throw new Error('Failed to fetch comment');
    }
  }

  // Stories and Highlights Endpoints
  async downloadStory(userId: string, storyId: string): Promise<{ url?: string }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ url?: string }>>(
        '/story/download',
        { params: { user_id: userId, story_id: storyId } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error downloading story:', error);
      throw new Error('Failed to download story');
    }
  }

  async getHighlightDetail(highlightId: string): Promise<{ stories: InstagramStory[] }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ stories: SocialCrawlStory[] }>>(
        '/highlight/detail',
        { params: { id: highlightId } }
      );

      if (response.status !== 200) {
        return { stories: [] };
      }

      const stories = response.data.data.stories || [];
      return {
        stories: stories.map(story => this.mapToInstagramStory(story))
      };
    } catch (error) {
      console.error('Error fetching highlight detail:', error);
      return { stories: [] };
    }
  }

  // Search and Discovery Endpoints
  async search(query: string): Promise<{ accounts: SocialCrawlFollower[]; hashtags: SocialCrawlHashtag[]; locations: SocialCrawlLocation[] }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{
        accounts: SocialCrawlFollower[];
        hashtags: SocialCrawlHashtag[];
        locations: SocialCrawlLocation[];
      }>>(
        '/search',
        { params: { query } }
      );

      if (response.status !== 200) {
        return { accounts: [], hashtags: [], locations: [] };
      }

      return response.data.data || { accounts: [], hashtags: [], locations: [] };
    } catch (error) {
      console.error('Error searching:', error);
      return { accounts: [], hashtags: [], locations: [] };
    }
  }

  async searchHashtag(hashtag: string): Promise<SocialCrawlHashtag> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlHashtag>>(
        '/search/hashtag',
        { params: { query: hashtag } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error searching hashtag:', error);
      throw new Error('Failed to search hashtag');
    }
  }

  async searchHashtagFeed(hashtag: string, cursor = ''): Promise<{ posts: InstagramPost[]; nextCursor?: string }> {
    try {
      const params: any = { query: hashtag };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ posts: SocialCrawlPost[]; next_cursor?: string }>>(
        '/search/hashtag/feed',
        { params }
      );

      if (response.status !== 200) {
        return { posts: [] };
      }

      const posts = response.data.data.posts || [];
      return {
        posts: posts.map(post => this.mapToInstagramPost(post, '')),
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error searching hashtag feed:', error);
      return { posts: [] };
    }
  }

  async searchReels(query: string): Promise<InstagramPost[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/search/reels',
        { params: { query } }
      );

      if (response.status !== 200) {
        return [];
      }

      const reels = response.data.data || [];
      return reels.map(reel => this.mapToInstagramPost(reel, ''));
    } catch (error) {
      console.error('Error searching reels:', error);
      return [];
    }
  }

  async searchLocation(location: string): Promise<SocialCrawlLocation[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlLocation[]>>(
        '/search/location',
        { params: { query: location } }
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error searching location:', error);
      return [];
    }
  }

  // Audio Endpoints
  async getAudio(audioId: string): Promise<any> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<any>>(
        '/audio',
        { params: { id: audioId } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching audio:', error);
      throw new Error('Failed to fetch audio');
    }
  }

  async getAudioReels(audioId: string): Promise<InstagramPost[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/audio/reels',
        { params: { id: audioId } }
      );

      if (response.status !== 200) {
        return [];
      }

      const reels = response.data.data || [];
      return reels.map(reel => this.mapToInstagramPost(reel, ''));
    } catch (error) {
      console.error('Error fetching audio reels:', error);
      return [];
    }
  }

  async getMusicTrending(): Promise<any[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<any[]>>(
        '/music/trending'
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching trending music:', error);
      return [];
    }
  }

  // Additional Endpoints
  async getCommentLikers(commentUrl: string): Promise<SocialCrawlFollower[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlFollower[]>>(
        '/comment/likers',
        { params: { comment_url: commentUrl } }
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching comment likers:', error);
      return [];
    }
  }

  async getHashtag(hashtag: string): Promise<SocialCrawlHashtag> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlHashtag>>(
        '/hashtag',
        { params: { query: hashtag } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching hashtag:', error);
      throw new Error('Failed to fetch hashtag');
    }
  }

  async getLocation(locationId: string): Promise<SocialCrawlLocation> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlLocation>>(
        '/location',
        { params: { id: locationId } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching location:', error);
      throw new Error('Failed to fetch location');
    }
  }

  async getLocationPosts(locationId: string, cursor = ''): Promise<{ posts: InstagramPost[]; nextCursor?: string }> {
    try {
      const params: any = { id: locationId };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<{ posts: SocialCrawlPost[]; next_cursor?: string }>>(
        '/location/posts',
        { params }
      );

      if (response.status !== 200) {
        return { posts: [] };
      }

      const posts = response.data.data.posts || [];
      return {
        posts: posts.map(post => this.mapToInstagramPost(post, '')),
        nextCursor: response.data.data.next_cursor
      };
    } catch (error) {
      console.error('Error fetching location posts:', error);
      return { posts: [] };
    }
  }

  async getMediaScreenText(url: string): Promise<{ text?: string }> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<{ text?: string }>>(
        '/media/screen-text',
        { params: { url } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error fetching media screen text:', error);
      throw new Error('Failed to fetch media screen text');
    }
  }

  async searchMentions(username: string, cursor = ''): Promise<InstagramPost[]> {
    try {
      const params: any = { query: username };
      if (cursor) params.cursor = cursor;

      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/search/mentions',
        { params }
      );

      if (response.status !== 200) {
        return [];
      }

      const posts = response.data.data || [];
      return posts.map(post => this.mapToInstagramPost(post, ''));
    } catch (error) {
      console.error('Error searching mentions:', error);
      return [];
    }
  }

  async searchPopular(): Promise<InstagramPost[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlPost[]>>(
        '/search/popular'
      );

      if (response.status !== 200) {
        return [];
      }

      const posts = response.data.data || [];
      return posts.map(post => this.mapToInstagramPost(post, ''));
    } catch (error) {
      console.error('Error searching popular:', error);
      return [];
    }
  }

  async searchProfiles(query: string): Promise<SocialCrawlFollower[]> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlFollower[]>>(
        '/search/profiles',
        { params: { query } }
      );

      if (response.status !== 200) {
        return [];
      }

      return response.data.data || [];
    } catch (error) {
      console.error('Error searching profiles:', error);
      return [];
    }
  }

  async getProfile(username: string): Promise<InstagramProfile> {
    try {
      const response = await this.axiosInstance.get<SocialCrawlResponse<SocialCrawlProfile>>(
        '/profile',
        { params: { handle: username } }
      );

      if (response.status !== 200) {
        throw new Error(`API Error: ${response.status} - ${JSON.stringify(response.data)}`);
      }

      if (!response.data.data) {
        throw new Error('No profile data found in response');
      }

      return this.mapToInstagramProfile(response.data.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw new Error('Failed to fetch profile');
    }
  }

  private mapToInstagramProfile(data: SocialCrawlProfile): InstagramProfile {
    return {
      id: data.id,
      username: data.username,
      name: data.full_name || data.username,
      full_name: data.full_name || data.username,
      avatar: data.profile_pic_url,
      avatar_hd: data.profile_pic_url,
      followers: data.follower_count || 0,
      following: data.following_count || 0,
      posts: data.media_count || 0,
      is_business: false,
      is_private: data.is_private || false,
      is_verified: data.is_verified || false,
      website: data.external_url,
      biography: data.biography,
      external_url: data.external_url,
      media_count: data.media_count || 0,
      follower_count: data.follower_count || 0,
      following_count: data.following_count || 0,
      profile_pic_url: data.profile_pic_url,
      profile_pic_url_hd: data.profile_pic_url,
      edge_owner_to_timeline_media: {
        count: data.media_count || 0,
        page_info: {
          has_next_page: false,
          end_cursor: null
        },
        edges: []
      }
    };
  }

  private mapToInstagramPost(data: SocialCrawlPost, username: string): InstagramPost {
    return {
      id: data.id,
      shortcode: data.shortcode,
      display_url: data.display_url,
      thumbnail_src: data.thumbnail_url || data.display_url,
      is_video: data.media_type === 'video',
      video_url: data.video_url || '',
      video_view_count: data.view_count || 0,
      edge_media_preview_like: {
        count: data.like_count || 0
      },
      edge_media_to_comment: {
        count: data.comment_count || 0
      },
      edge_media_to_caption: {
        edges: data.caption ? [{
          node: {
            text: data.caption
          }
        }] : []
      },
      taken_at_timestamp: Math.floor(new Date(data.taken_at).getTime() / 1000),
      owner: {
        id: data.ext?.author_id || '',
        username: data.ext?.author_username || username,
        profile_pic_url: data.ext?.author_profile_pic_url || ''
      },
      permalink: data.url
    };
  }

  private mapToInstagramStory(data: SocialCrawlStory): InstagramStory {
    return {
      id: data.id,
      display_url: data.display_url,
      video_url: data.video_url,
      owner: {
        id: data.user_id,
        username: data.username,
        profile_pic_url: data.profile_pic_url
      },
      taken_at_timestamp: Math.floor(new Date(data.taken_at).getTime() / 1000),
      is_video: data.media_type === 'video'
    };
  }

  private mapToInstagramHighlight(data: SocialCrawlHighlight): InstagramHighlight {
    return {
      id: data.id,
      title: data.title,
      cover_media: {
        thumbnail_src: data.cover_url
      },
      owner: {
        id: data.user_id,
        username: data.username
      }
    };
  }
}

export default new InstagramService();

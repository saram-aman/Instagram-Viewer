import { searchApi } from '../http.common';
import { InstagramSearchResult } from '../types/instagram';

class InstagramService {
  async searchProfile(username: string): Promise<InstagramSearchResult> {
    try {
      const data = await searchApi.searchInstagramProfile(username);
      console.log("data", data);
      return data;
    } catch (error) {
      console.error('Error in InstagramService:', error);
      throw error;
    }
  }
}

export default new InstagramService();

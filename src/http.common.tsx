import axios from 'axios';

if (!process.env.REACT_APP_SEARCHAPI_KEY) {
    console.error('REACT_APP_SEARCHAPI_KEY is not defined. Please check your .env file and restart the development server.');
}

const API_KEY = process.env.REACT_APP_SEARCHAPI_KEY;

export const searchApi = {
    baseURL: 'https://www.searchapi.io/api/v1',
    async searchInstagramProfile(username: string) {
        try {
            const response = await axios.get(`${this.baseURL}/search`, {
                params: {
                    engine: 'instagram_profile',
                    username: username,
                    api_key: API_KEY
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching Instagram profile:', error);
            throw error;
        }
    }
};
import axios, { AxiosInstance } from 'axios';

const instance: AxiosInstance = axios.create({
    baseURL: 'https://localhost/api/instagramapi/instagram/',
    headers: {
        "Content-Type": "application/x-www-form-urlencoded",
    }
});

export default instance;
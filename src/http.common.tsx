import axios, { AxiosInstance } from 'axios';

const instance: AxiosInstance = axios.create({
    baseUrl: '',
    mode: 'cors',
    headers: {
        "Content-Type": "application/x-www-form-urlencoded"
    }
})
export default instance;
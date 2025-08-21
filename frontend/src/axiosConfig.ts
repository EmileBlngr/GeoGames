import axios, { AxiosInstance } from 'axios';
import { logout } from './store/slices/authentificationSlice';
import { showNotification } from './store/slices/notificationSlice';
import { StatusEnum } from './utils/constants';
import { store } from './store/store';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_GEOGAMES_URL || 'http://localhost:5000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
axiosInstance.interceptors.response.use(
  response => response, // If OK, return response
  error => {
    if (error.response) {
      const { status } = error.response;
      const { message } = error.message;

      // If 403, token expired, expired session notification and logout
      if (status === 401 || message === 'Token expired') {
        store.dispatch(
          showNotification({
            status: StatusEnum.Error,
            message: 'Votre session a expirée, veuillez vous reconnecter.'
          })
        );
        store.dispatch(logout());
      }
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

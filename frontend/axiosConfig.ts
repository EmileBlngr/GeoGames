import axios, { AxiosInstance } from 'axios';

// Créer une instance Axios
const axiosInstance: AxiosInstance = axios.create({
  baseURL: 'https://api.example.com', // Remplacez par l'URL de base de votre API
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
// Intercepteur de requête
axiosInstance.interceptors.request.use(
  config => {
    // Ajoutez un token ou d'autres informations dans les en-têtes ici
    // par exemple : config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Intercepteur de réponse
axiosInstance.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    console.error('Erreur de réponse Axios:', error);
    return Promise.reject(error);
  }
);

export default axiosInstance;

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import auth from '@react-native-firebase/auth';
import {getStorageName} from '../../helpers/storageName';

const BASE_URL = 'https://apidev.aphid.com/';
export const instance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const instanceFile = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

let isRefreshing = false;
let refreshSubscribers = [];
let tokenExpirationTime = null; // Переменная для хранения времени истечения токена

// Подписка запросов на обновление токена
const subscribeTokenRefresh = cb => {
  refreshSubscribers.push(cb);
};

// Выпуск запросов с новым токеном
const onRefreshed = token => {
  refreshSubscribers.forEach(cb => cb(token));
  refreshSubscribers.length = 0;
};

// Проверка истечения срока действия токена перед каждым запросом
const checkTokenExpiration = async () => {
  try {
    const user = auth().currentUser;
    if (user) {
      // Если время истечения токена уже сохранено
      if (tokenExpirationTime) {
        const currentTime = new Date();
        const tokenExpiresIn = new Date(tokenExpirationTime) - currentTime;

        // Если токен еще действителен (больше чем на 1 минуту)
        if (tokenExpiresIn > 60000) {
          return await AsyncStorage.getItem(getStorageName.accessToken);
        }
      }

      // Получаем новый токен и его время истечения
      const tokenResult = await user.getIdTokenResult();
      tokenExpirationTime = tokenResult.expirationTime;

      // Если токен истекает через минуту или меньше, обновляем его
      if (new Date(tokenExpirationTime) - new Date() < 60000) {
        const newToken = await user.getIdToken(true); // Принудительное обновление токена
        await AsyncStorage.setItem(getStorageName.accessToken, newToken);
        console.log('Token updated');
        return newToken;
      }

      return tokenResult.token;
    } else {
      throw new Error('User is not authenticated');
    }
  } catch (error) {
    console.error('Error checking token expiration:', error);
    throw error;
  }
};

// Добавление токена авторизации в каждый запрос
const addAuthTokenToConfig = async config => {
  try {
    const token = await checkTokenExpiration();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error('Error retrieving token from storage:', error);
  }
  return config;
};

// Обработчик ошибок (включая 401)
const handleResponseError = async error => {
  const originalRequest = error.config;

  // Если ошибка не 401 или запрос уже был повторен
  if (error.response?.status !== 401 || originalRequest._retry) {
    return Promise.reject(error);
  }

  originalRequest._retry = true;

  if (!isRefreshing) {
    isRefreshing = true;
    try {
      const user = auth().currentUser;

      if (user) {
        console.log('Fetching new token from Firebase...');
        // Получаем новый токен через Firebase
        const newToken = await user.getIdToken(true);
        console.log('New token received:', newToken);

        // Сохраняем новый токен
        await AsyncStorage.setItem(getStorageName.accessToken, newToken);
        console.log('Token saved in AsyncStorage');

        // Оповещаем подписчиков о новом токене
        onRefreshed(newToken);
      } else {
        throw new Error('User is not authenticated');
      }
    } catch (refreshError) {
      console.error('Error refreshing token:', refreshError);
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }

  // Ждем обновления токена и повторяем запрос
  return new Promise(resolve => {
    subscribeTokenRefresh(token => {
      console.log('Retrying request with new token');
      // Повторяем запрос с обновленным токеном
      const newRequest = {
        ...originalRequest,
        headers: {
          ...originalRequest.headers,
          Authorization: `Bearer ${token}`,
        },
      };
      resolve(axios(newRequest));
    });
  });
};

// Интерсептор для добавления токена в каждый запрос
instance.interceptors.request.use(
  async config => addAuthTokenToConfig(config),
  error => Promise.reject(error),
);

// Интерсептор для обработки ошибок
instance.interceptors.response.use(
  response => response,
  async error => handleResponseError(error),
);

// Интерсептор для файлового инстанса
instanceFile.interceptors.request.use(
  async config => addAuthTokenToConfig(config),
  error => Promise.reject(error),
);

instanceFile.interceptors.response.use(
  response => response,
  async error => handleResponseError(error),
);

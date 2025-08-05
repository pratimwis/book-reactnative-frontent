import { create } from 'zustand';
import Cookies from 'js-cookie';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { API_URL } from '@/constants/api';

export const userAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  isLoading: false,
  accessToken: null,
  register: async (registerData) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: registerData.username,
          password: registerData.password,
          email: registerData.email,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem(
        'accessToken',
        JSON.stringify(data.accessToken)
      );
      await set({
        user: data.user,
        accessToken: data.accessToken,
        isLoading: false,
      });
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.message };
    }
  },
  login: async (loginData) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password,
        }),
      });
       const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem(
        'accessToken',
        JSON.stringify(data.accessToken)
      );
      await set({
        user: data.user,
        accessToken: data.accessToken,
        isLoading: false,
      });
      return { success: true };
    } catch (error) {
       Alert.alert("Error","Login Failed");
      set({ isLoading: false });
      return { success: false, error: error.message };
     
    }
  },
  logout: async () => {
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('accessToken');
    set({ user: null, accessToken: null });
  },
  checkAuth: async () => {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const userJson = await AsyncStorage.getItem('user');
      const user = userJson ? JSON.parse(userJson) : null;
      set({ accessToken, user });
    } catch (error) {
      Alert.alert("Error","Not authorize")
    }
  },
}));

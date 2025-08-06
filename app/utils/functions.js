import AsyncStorage from '@react-native-async-storage/async-storage';

export const getDataStorage = async key => {
  try {
    const getData = await AsyncStorage.getItem(key);
    return getData;
  } catch (e) {
    console.warn(e);
  }
};

export const storeDataStorage = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(e);
  }
};

export const removeStoreDataStorage = async key => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.warn(e);
  }
};
export const removeMultipleStoreDataStorage = async keys => {
  try {
    await AsyncStorage.multiRemove(keys);
  } catch (e) {
    console.warn(e);
  }
};

export const getAllDataStorage = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const data = await AsyncStorage.multiGet(keys);
    return data;
  } catch (e) {
    console.warn(e);
  }
};

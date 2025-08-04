import AsyncStorage from '@react-native-async-storage/async-storage';
//store data
export const storeData = async (key, value) => {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Saving error', e);
    }
};
//get data
export const getData = async (key) => {
    try {
        const value = await AsyncStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    } catch (e) {
        console.error('Reading error', e);
        return null;
    }
};
//remove data
export const removeData = async (key) => {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    } catch (e) {
        console.error('Remove error', e);
        return false;
    }
};

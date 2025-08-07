import AsyncStorage from "@react-native-async-storage/async-storage";
const getFromAsyncStorage = async () => {
    const comm = await AsyncStorage.getItem('commandes');
    if(comm !== null) {
         return  JSON.parse(comm);
    }
    return null;
    };
export default getFromAsyncStorage;

import { api } from "../src/api/api";
import EncryptedStorage from "react-native-encrypted-storage";
export const AddToken = async(fcmToken:string)=>{
    const accessToken = await EncryptedStorage.getItem('accessToken');
    api.post('user/addtoken',{fcmToken:fcmToken},
        {headers:{
            Authorization:accessToken,
        }}).then(()=>{
        console.log('Token Bien Ajoute');
    })
    .catch((err)=>{
        console.log(err);
    });
};

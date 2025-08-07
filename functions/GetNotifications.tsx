import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import { updateAllNotification } from '../Redux/NotificationsSlice';
import { AppDispatch } from '../Redux/Store';
export const GetNotifications = async(dispatch: AppDispatch)=>{
    const acessToken = await EncryptedStorage.getItem('accessToken');
    api.get('/notification/getnotifications',{
        headers:{
            Authorization:acessToken,
        },
    }).then((reponse)=>{
        console.log('recuperation de reponse');
        if(reponse.data.Notifications) {
             dispatch(updateAllNotification(reponse.data.Notifications));
        }
    }).catch((err)=>{
        console.log(err);
        console.log('erreure');/*ne faire rien sa no bloque pas l'app !!!*/});
};

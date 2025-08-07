import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { api } from '../src/api/api';
import EncryptedStorage from 'react-native-encrypted-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
type props ={
    setloading:React.Dispatch<React.SetStateAction<boolean>>,
    navigation:NativeStackNavigationProp<ParametreScreen>,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>
}
export const Deconnecter = async({setloading,navigation,setShowErrorDialog}:props)=>{
    setloading(true);
    try {
        const allkeys = await AsyncStorage.getAllKeys();
        const keysTodelete = allkeys.filter((key)=>key !== 'isFirstAccessToApp' && key !== 'fcmToken');
        await AsyncStorage.multiRemove(keysTodelete);
        const acessToken = await EncryptedStorage.getItem('accessToken');
        const fcmToken = await AsyncStorage.getItem('fcmToken');
        api.post('/user/deconnecter',{fcmToken:fcmToken},{
            headers:{
                Authorization:acessToken,
            },
        }).then((reponse)=>{
            console.log(reponse);
            setloading(false);
            navigation.navigate('logIn');
        }).catch((err)=>{
            console.log(err);
            setloading(false);
            setShowErrorDialog(true);
        });
    }
    catch(err){
        console.log(err);
        setloading(false);
        setShowErrorDialog(true);
    }
};

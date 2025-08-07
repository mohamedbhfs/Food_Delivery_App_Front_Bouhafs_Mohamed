import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import React from 'react';
export const SetNotificationIsRead = async(setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>)=>{
    const acessToken = await EncryptedStorage.getItem('accessToken');
      api.post('/notification/refreshisread',null,{
        headers:{
          Authorization:acessToken,
        },
      }).then(()=>{
      console.log('notification sont maj');
      })
      .catch(()=>{
        console.log('erreure dans la maj de isread');
        setShowErrorDialog(true);
      });
};

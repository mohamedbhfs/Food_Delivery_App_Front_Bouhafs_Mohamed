import React from 'react';
import { api } from '../src/api/api';
import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommandesType } from '../Types/CommandesType';
type props={
    setloading:React.Dispatch<React.SetStateAction<boolean>>,
    commandes:CommandesType,
    setcommandes:React.Dispatch<React.SetStateAction<CommandesType|null>>,
    setvisiblesuccess:React.Dispatch<React.SetStateAction<boolean>>,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,
}
export const AddCommande = async({setloading,commandes,setcommandes,setvisiblesuccess,setShowErrorDialog}:props)=>{
    setloading(true);
    const Commandes = commandes.map(({Id,Name,NbCommandes})=>({
        Id,
        Name,
        NbCommandes,
    }));
    const acessToken = await EncryptedStorage.getItem('accessToken');
    const today = new Date();
    api.post('commande/addcommande',{DateCommande:today,Commandes:Commandes},{
        headers:{
            Authorization:acessToken,
        },
    }).then(()=>{
        console.log('success');
        setloading(false);
        AsyncStorage.removeItem('commandes');
        setcommandes(null);
        setvisiblesuccess(true);
    }).catch(()=>{
        setloading(false);
        setShowErrorDialog(true);
    });
};

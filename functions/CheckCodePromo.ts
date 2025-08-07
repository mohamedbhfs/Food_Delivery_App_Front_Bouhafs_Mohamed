import React from "react";
import { api } from "../src/api/api";
import EncryptedStorage from "react-native-encrypted-storage";
type props={
    Key:string,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,
    setshowerrors:React.Dispatch<React.SetStateAction<boolean>>,
    setloading:React.Dispatch<React.SetStateAction<boolean>>,
    setRemise:React.Dispatch<React.SetStateAction<string>>,
    setvisible:React.Dispatch<React.SetStateAction<boolean>>
};
export  const CheckCodePromo = async ({Key,setShowErrorDialog,setshowerrors,setloading,setRemise,setvisible}:props)=>{
    setloading(true);
    const accessToken = await EncryptedStorage.getItem('accessToken');
    api.post('/codepromo/addcodepromouser',{Key:Key},{
        headers:{
            Authorization:accessToken,
        },
    }).then((reponse)=>{
        setloading(false);
        setvisible(false);
        setTimeout(()=>{
            setRemise(reponse.data.remise.toString());
        },1000);
    }).catch((err)=>{
        setloading(false);
        if(err.response.data.status === 400 && err.response.data.error === 'CodePromo invalide'){
            setshowerrors(true);
        }
        else {
            setShowErrorDialog(true);
        }
    });
};

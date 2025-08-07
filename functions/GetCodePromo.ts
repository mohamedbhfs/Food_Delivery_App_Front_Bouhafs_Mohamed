import { api } from "../src/api/api";
import React from "react";
import EncryptedStorage from "react-native-encrypted-storage";
type props={
    setRemise:React.Dispatch<React.SetStateAction<string>>,
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,
}
export const GetCodePromo = async({setRemise,setShowErrorDialog}:props)=>{
      //verifie de la base de donne si nouvelle appareil + a fait code promo dans d autre
      const acessToken = await EncryptedStorage.getItem('accessToken');
      api.get('/codepromo/getcodepromouser',{
        headers:{
          Authorization:acessToken,
        },
      }).then((reponse)=>{
        console.log(reponse);
        if(reponse.data.id_codepromousage) {
        setRemise(reponse.data.remise.toString());
        }
        else {setRemise('0');}
      })
      .catch((err)=>{
        console.log(err);
        setShowErrorDialog(true);
      });
   };

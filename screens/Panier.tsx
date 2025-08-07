import { View, StyleSheet, Dimensions, ScrollView, Text, TouchableOpacity,ActivityIndicator } from 'react-native';
import React, {  useState } from 'react';
import FoodPanier from '../components/FoodPanier';
import { TicketPercent } from 'lucide-react-native';
import { poppinregular, poppinsemibold, primarycolor } from '../Constants/Constant';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CodePromo from '../components/CodePromo';
import DialogError from '../components/DialogError';
import { PaperProvider } from 'react-native-paper';
import { GetCodePromo } from '../functions/GetCodePromo';
import { CommandesType } from '../Types/CommandesType';
import SuccessCommande from '../components/SuccessCommande';
import { useCallback } from 'react';
import { AddCommande } from '../functions/AddCommande';
import { rMS } from '../functions/moderatescale';
const {width} = Dimensions.get('screen');
const calcultotalprice = (commandes:CommandesType)=>{
  var price = 0;
  commandes.map((commande)=>{
      commande.NbCommandes.map((_,i)=>{
         price += commande.NbCommandes[i].Price * commande.NbCommandes[i].Nb;
      });
  });
  return price;
};
const getFromAsyncStorage = async ({setcommandes}:{setcommandes:React.Dispatch<React.SetStateAction<CommandesType|null>>}) => {
  const comm = await AsyncStorage.getItem('commandes');
  if(comm !== null) {
      setcommandes(JSON.parse(comm));
  }
  else {
      setcommandes(null);
  }
  };
const Panier = () => {
  const [commandes,setcommandes] = useState<CommandesType|null>(null);
  const [loading,setloading] = useState(false);
  const [ShowErrorDialog,setShowErrorDialog] = useState(false);
  const [visiblecodepromo,setvisiblecodepromo] = useState(false);
  const [visiblesuccess,setvisiblesuccess] = useState(false);
  const [remise,setRemise] = useState('NULL');
  console.log(commandes);
  useFocusEffect(
    useCallback(()=>{
      getFromAsyncStorage({setcommandes:setcommandes});
      GetCodePromo({setRemise:setRemise,setShowErrorDialog:setShowErrorDialog});
      return () => {};
    },[])
  );
  return (
    <PaperProvider>
      { remise !== 'NULL' &&
      <View style={styles.Container}>
          <ScrollView contentContainerStyle={{gap:10}} style={{marginTop:20,marginBottom:20}} showsVerticalScrollIndicator={false}>
            {
              commandes !== null && (
              commandes.map(({Name,Image,NbCommandes},index)=>(
                <FoodPanier key={index} name={Name} image={Image} NbCommandes={NbCommandes}/>
              ))
              )
            }
            <View style={{borderRadius:rMS(20),padding:rMS(5),backgroundColor:'#fff',gap:rMS(10)}} >
              <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
                <TicketPercent size={rMS(30)}/>
                <Text style={{fontSize:rMS(16),fontFamily:poppinsemibold}}>Code Promo</Text>
                <TouchableOpacity onPress={()=>{setvisiblecodepromo(true);}} style={{paddingHorizontal:rMS(5),paddingVertical:rMS(10),borderRadius:rMS(20),backgroundColor:primarycolor}} disabled={remise !== '0' ? true : false}>
                  <Text style={{fontSize:rMS(16),fontFamily:poppinregular,color:'#fff'}}>Ajouter</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <View style={{padding:rMS(10),backgroundColor:'#fff',borderRadius:rMS(20),marginBottom:rMS(10)}}>
              <Text style={{fontSize:rMS(10),fontFamily:poppinsemibold}}>Resume de la commande</Text>
              <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                <Text style={{fontSize:rMS(16),fontFamily:poppinregular}}>Food</Text>
                <Text style={{fontSize:rMS(16),fontFamily:poppinsemibold}}>{commandes !== null ? calcultotalprice(commandes) : 0}Da</Text>
              </View>
                <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                <Text style={{fontSize:rMS(16),fontFamily:poppinregular}}>Livraison</Text>
                <Text style={{fontSize:rMS(16),fontFamily:poppinsemibold}}>0Da</Text>
              </View>
                <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                <Text style={{fontSize:rMS(16),fontFamily:poppinregular}}>Remise</Text>
                <Text style={{fontSize:rMS(16),fontFamily:poppinsemibold}}>{remise}DA</Text>
              </View>
            </View>
            { commandes !== null &&
            <TouchableOpacity style={{width:width*0.8,padding:rMS(5),alignItems:'center',backgroundColor:primarycolor,alignSelf:'center',borderRadius:rMS(20)}} disabled={loading} onPress={()=>{
              AddCommande({setloading:setloading,commandes:commandes,setcommandes:setcommandes,setvisiblesuccess:setvisiblesuccess,setShowErrorDialog:setShowErrorDialog});
            }}>
              {
                !loading ? (
              <Text style={{fontSize:rMS(20),fontFamily:poppinregular,color:'#fff'}}>valider la commende</Text>)
              : (
                <ActivityIndicator color={'#fff'}/>
              )
              }
            </TouchableOpacity>
            }
            </View>
          </ScrollView>
          <CodePromo setShowErrorDialog={setShowErrorDialog} visible={visiblecodepromo} setvisible={setvisiblecodepromo} setRemise={setRemise}/>
          <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
          <SuccessCommande Setvisiblesuccess={setvisiblesuccess} visiblesuccess={visiblesuccess} />
      </View>
}
  </PaperProvider>
  );
};

export default Panier;
const styles = StyleSheet.create({
  Container:{
        paddingHorizontal:10,
        paddingBottom:20,
        flex:1,
        backgroundColor:'#F4F4F4',
    },
});

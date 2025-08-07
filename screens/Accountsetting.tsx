import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import { ArrowRight, LogOut, UserPen, UserPlus } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import {poppinregular, poppinsemibold, primarycolor } from '../Constants/Constant';
import { StyleSheet } from 'react-native';
import Dropdown from '../components/Dropdown';
import Share from 'react-native-share';
import { useState } from 'react';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { Deconnecter } from '../functions/Deconnecter';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { rMS } from '../functions/moderatescale';
type props =NativeStackNavigationProp<ParametreScreen>;
const Accountsetting = () => {
  const [ShowErrorDialog,setShowErrorDialog] = useState(false);
  const [loading,setloading] = useState(false);
  const navigation = useNavigation<props>();
  return (
    <PaperProvider>
      <View style={styles.Container}>
          {!loading ? (<View>
              <View style={{alignSelf:'center',alignItems:'center',gap:rMS(10),marginBottom:rMS(20)}}>
                  <View style={{width:rMS(60),height:rMS(60),borderRadius:rMS(30),backgroundColor:primarycolor,justifyContent:'center',alignItems:'center'}}>
                    <Text style={{fontSize:rMS(30),fontFamily:poppinsemibold,textAlign:'center',color:'#fff'}}>M</Text>
                  </View>
                  <View style={{alignItems:'center'}}>
                    <Text style={{fontSize:rMS(18),fontFamily:poppinsemibold}}>Bouhafs Mohamed</Text>
                  </View>
              </View>
              <View style={{gap:rMS(10),padding:rMS(10),borderRadius:rMS(20),backgroundColor:'#fff',marginBottom:rMS(10)}}>
                <TouchableOpacity style={{flexDirection:'row',justifyContent:'space-between'}}>
                  <UserPen size={rMS(20)}/>
                  <Text style={{fontSize:rMS(18),fontFamily:poppinregular}}>Modifier le profil</Text>
                  <ArrowRight size={rMS(20)}/>
                </TouchableOpacity>
                <Dropdown/>
              </View>
              <TouchableOpacity onPress={()=>{
                Share.open({
                message: 'Télécharge cette app !',
                url: 'https://monapp.com',
              });
              }}>
              <LinearGradient colors={['#EF7C06',primarycolor]} style={{padding:10,borderRadius:20,flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:20,marginBottom:80}} >
                  <UserPlus size={rMS(30)} color={'#fff'} />
                  <View>
                    <Text style={{fontSize:rMS(18),fontFamily:poppinregular,color:'#fff'}}>Inviter Vos Amies</Text>
                    <Text style={{fontSize:rMS(12),fontFamily:poppinregular,color:'#fff'}}>Ajouter Plus D'amies dans votre Community</Text>
                  </View>
              </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={{flexDirection:'row',alignItems:'center' ,justifyContent:'space-between',padding:10,borderRadius:20,backgroundColor:'#fff'}} onPress={()=>{Deconnecter({setloading:setloading,setShowErrorDialog:setShowErrorDialog,navigation:navigation})}}>
                <LogOut size={rMS(20)} color={primarycolor}/>
                <Text style={{fontSize:rMS(18),fontFamily:poppinregular,color:primarycolor}}>Se deconnecter</Text>
                <Text/>
              </TouchableOpacity>
              <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
              </View>) :
              (
                <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
                  <ActivityIndicator size={rMS(40)} color={primarycolor}/>
                </View>
              )
              }
        </View>
      </PaperProvider>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(10),
        flex:1,
        backgroundColor:'#F4F4F4',
    },
});
export default Accountsetting;

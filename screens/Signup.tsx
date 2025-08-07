import { View, Text,TouchableOpacity,StyleSheet,TextInput, Dimensions,ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import { primarycolor,poppinsemibold,poppinregular,backgroundcolor } from '../Constants/Constant';
import { PaperProvider } from 'react-native-paper';
import { Controller,useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Schema } from '../Types/FormSignupSchema';
import WaveHeader from '../components/WaveHeader';
import { CircleUser, Lock, Mail } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import DialogError from '../components/DialogError';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { rMS } from '../functions/moderatescale';
const {height} = Dimensions.get('screen');
const Champs = [{
        Name:'Nom_complet',
        Icon:CircleUser,
    },
    {
        Name:'Email',
        Icon:Mail,
    },
    {
        Name:'Password',
        Icon:Lock,
    },
] as const;
type props=NativeStackNavigationProp<ParametreScreen,'Singup'>;
const Signup = () => {
    const navigation = useNavigation<props>();
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const [loading,setLoading] = useState(false);
    const {control,setError,handleSubmit,formState:{errors}} = useForm({
        resolver:zodResolver(Schema),
    });
    const onsubmit =  (data:{Nom_complet:string,Email:string,Password:string})=>{
    //appelle Api
    //si aucun erreure
    setLoading(true);
    api.post('/user/signUp',data,{headers:{
        'Content-Type':'application/json',
    }}).then((reponse)=>{
        EncryptedStorage.setItem('accessToken',reponse.data.token).then(()=>{
        setLoading(false);
        AsyncStorage.setItem('isFirstAccessToApp','false');
        navigation.navigate('MainTabs');
        });
    }).
    catch((err)=>{
        setLoading(false);
        if(err.status === 409) {
            setError('Email',{ type: 'manual', message: 'Email déjà utilisé' });
        }
        else {
            setShowErrorDialog(true);
        }
    });
};
  return (
    <PaperProvider>
        <View style={styles.Container}>
                <WaveHeader/>
                <Text style={{fontSize:rMS(26),fontFamily:poppinsemibold,textAlign:'center',marginBottom:rMS(20)}}>S'inscrire</Text>
                <View style={{marginBottom:rMS(20)}}>
                  {Champs.map((champ,index)=>{
                    const borderColor = !errors[champ.Name] ? 'rgba(0,0,0,0.2)' : 'red';
                    return (
                    <View key={index} style={{marginBottom:rMS(20)}}>
                        <Controller
                         control={control}
                         name={champ.Name}
                         render={({field:{onChange,value}})=>(
                                <View style={{paddingHorizontal:rMS(10),borderWidth:1,borderColor:borderColor,borderRadius:rMS(10),flexDirection:'row',alignItems:'center',gap:rMS(10),marginBottom:rMS(5)}}>
                                    <champ.Icon size={rMS(20)} />
                                    <TextInput style={{fontSize:rMS(14),fontFamily:poppinregular,flex:1}} placeholder={champ.Name} value={value} selectionColor="black" onChangeText={onChange} secureTextEntry={champ.Name === 'Password' ? true : false}/>
                                </View>
                        )}
                         />
                         {errors[champ.Name] && (
                             <Text style={{fontSize:rMS(14),fontFamily:poppinregular,color:'red'}}>{errors[champ.Name]?.message}</Text>
                                )
                        }
                    </View>);
                  })}
                </View>
                <TouchableOpacity style={{padding:rMS(5),backgroundColor:primarycolor,alignItems:'center',borderRadius:rMS(20),marginBottom:rMS(20),minHeight:rMS(35)}} onPress={handleSubmit(onsubmit)} disabled={loading}>
                        {!loading ? (<Text style={{fontSize:rMS(16),fontFamily:poppinregular,color:'#fff'}}>S'inscrire</Text>) :
                        (<ActivityIndicator color={'#fff'}/>)}
                </TouchableOpacity>
                <View>
                    <View style={{marginBottom:rMS(10),alignItems:'center'}}>
                        <Text style={{fontSize:rMS(14),fontFamily:poppinsemibold}}>Ou</Text>
                    </View>
                    <View style={{flexDirection:'row',justifyContent:'center',gap:rMS(5)}}>
                        <Text style={{fontSize:rMS(14),fontFamily:poppinregular}}>Vous deja un compte?</Text>
                        <TouchableOpacity onPress={()=>navigation.push('logIn')}><Text style={{fontSize:rMS(14),fontFamily:poppinsemibold,color:primarycolor}}>Se connecter</Text></TouchableOpacity>
                    </View>
                </View>
            <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog} />
            </View>
        </PaperProvider>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:rMS(10),
        flex:1,
        paddingTop:height * 0.01,
        backgroundColor:backgroundcolor,
        justifyContent:'center',
    },
});
export default Signup;

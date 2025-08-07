import { View, Text ,StyleSheet, Dimensions, TextInput, TouchableOpacity,ActivityIndicator} from 'react-native';
import React, { useState } from 'react';
import { backgroundcolor, poppinregular, poppinsemibold, primarycolor } from '../Constants/Constant';
import WaveHeader from '../components/WaveHeader';
import { Lock, Mail } from 'lucide-react-native';
import { Controller,useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Schema } from '../Types/FormSignInSchema';
import EncryptedStorage  from 'react-native-encrypted-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { useNavigation } from '@react-navigation/native';
import { api } from '../src/api/api';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { rMS } from '../functions/moderatescale';
const {height} = Dimensions.get('screen');
const champs = ['Email','Password'] as const;
type props=NativeStackNavigationProp<ParametreScreen,'logIn'>;
const Login = () => {
    const navigation = useNavigation<props>();
    const {control,handleSubmit,formState:{errors}} = useForm({
        resolver:zodResolver(Schema),
    });
    const [loading,setLoading] = useState(false);
    const [showInvalideEmailPassword,setShowInvalideEmailPassword] = useState(false);
    const [ShowErrorDialog,setShowErrorDialog] = useState(false);
    const onsubmit = (data:{Email:string,Password:string})=>{
        setLoading(true);
        api.post('/user/login',data,{
            headers:{
                'Content-Type':'application/json',
            },
        }).then((reponse)=>{
            console.log(reponse.data.token);
            EncryptedStorage.setItem('accessToken',reponse.data.token).then(()=>{
                setLoading(false);
                navigation.navigate('MainTabs');
            }).catch((err)=>{
                console.log(err);
            });
        }).catch((err)=>{
            setLoading(false);
            if(err.response && err.response.status === 400) {
                setShowInvalideEmailPassword(true);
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
            <View style={{marginTop:rMS(80),flex:1,justifyContent:'center'}}>
                <Text style={{fontSize:rMS(26),fontFamily:poppinsemibold,textAlign:'center',marginBottom:rMS(20)}}>Se Connecter</Text>
                <View style={{marginBottom:rMS(20)}}>
                    <View>
                        {
                            champs.map((champ,index)=>{
                                return (
                                    <View key={index} style={{marginBottom:rMS(20)}}>
                                        <Controller
                                        control={control}
                                        name={champ}
                                        render={({field:{onChange,value}})=>(
                                            <View style={{marginBottom:rMS(5),paddingHorizontal:rMS(5),borderWidth:1,borderColor:'rgba(0,0,0,0.2)',borderRadius:rMS(10),flexDirection:'row',alignItems:'center',gap:rMS(5)}}>
                                                {index === 0 ? <Mail size={rMS(25)} /> : <Lock size={rMS(20)}/> }
                                                <TextInput placeholder={champ} style={{fontSize:14,fontFamily:poppinregular,flex:1}} selectionColor="black" secureTextEntry={champ === 'Password' ? true : false} value={value} onChangeText={(text)=>{
                                                    if(showInvalideEmailPassword) {setShowInvalideEmailPassword(false);}
                                                    onChange(text);}}/>
                                            </View>
                                        )}
                                        />
                                        {errors[champ] && (
                                                    <Text style={{fontSize:rMS(14),fontFamily:poppinregular,color:'red'}}>{errors[champ].message}</Text>
                                                )
                                        }
                                    </View>
                                );
                            })
                    }
                    </View>
                    <TouchableOpacity style={{alignSelf:'flex-end'}}>
                        <Text style={{fontSize:rMS(12),fontFamily:poppinregular,color:primarycolor}}>oublie le mote de passe?</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={{padding:rMS(5),backgroundColor:primarycolor,alignItems:'center',borderRadius:20,marginBottom:20,minHeight:35}} disabled={loading} onPress={handleSubmit(onsubmit)}>
                        {!loading ? (<Text style={{fontSize:rMS(16),fontFamily:poppinregular,color:'#fff'}}>Se Connecter</Text>) :
                        (<ActivityIndicator color={'#fff'}/>)}
                </TouchableOpacity>
                {showInvalideEmailPassword && <Text style={{fontSize:rMS(16),fontFamily:poppinregular,color:'red',textAlign:'center',marginBottom:20}}>Email ou Password incorrect</Text>}
                <View>
                    <View style={{marginBottom:rMS(10),alignItems:'center'}}>
                        <Text style={{fontSize:rMS(14),fontFamily:poppinsemibold}}>Ou</Text>
                    </View>
                    <View style={{flexDirection:'row',justifyContent:'center'}}>
                        <Text style={{fontSize:rMS(14),fontFamily:poppinregular}}>Vous n'avez pas de compte ?</Text>
                        <TouchableOpacity onPress={()=>navigation.navigate('Singup')}><Text style={{fontSize:rMS(14),fontFamily:poppinsemibold,color:primarycolor}}>Créez-en un</Text></TouchableOpacity>
                    </View>
                </View>
            </View>
        <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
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
    },
});
export default Login;

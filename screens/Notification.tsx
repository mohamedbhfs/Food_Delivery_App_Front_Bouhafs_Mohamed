import { Dimensions, Image, ScrollView, Text, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import { StyleSheet,TouchableOpacity } from 'react-native';
import { ArrowLeft, CircleSmall } from 'lucide-react-native';
import { poppinregular, primarycolor } from '../Constants/Constant';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import {  useSelector } from 'react-redux';
import { RootState } from '../Redux/Store';
import { NotificationType } from '../Types/NotificationType';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { VerifyExistNotificationNotRead } from '../functions/VerifyExistNotificationNotRead';
import { SetNotificationIsRead } from '../functions/SetNotificationIsRead';
import { PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { rMS } from '../functions/moderatescale';
const {height} = Dimensions.get('screen');
type props=NativeStackNavigationProp<ParametreScreen>;
dayjs.locale('fr');
const Notification = () => {
  const navigation = useNavigation<props>();
  const notifications:NotificationType[] = useSelector((state:RootState)=>state.NotificationsReducers);
  const [ShowErrorDialog,setShowErrorDialog] = useState(false);
  useFocusEffect(
    useCallback(()=>{
      if(notifications.length > 0 && VerifyExistNotificationNotRead(notifications)) {
      SetNotificationIsRead(setShowErrorDialog);
    }
    },[notifications])
  );
  return (
    <PaperProvider>
      <View style={styles.Container}>
        <View style={{flexDirection:'row',alignItems:'center',marginBottom:10}}>
          <TouchableOpacity style={{padding:rMS(10),borderRadius:rMS(20),backgroundColor:'#fff'}} onPress={()=>navigation.pop()}>
                <ArrowLeft size={rMS(25)} strokeWidth={2}/>
          </TouchableOpacity>
          <Text style={{position:'absolute',textAlign:'center',fontSize:rMS(20),fontFamily:poppinregular,left:'50%',transform:[{translateX:'-50%'}]}}>Notification</Text>
        </View>
        <ScrollView style={{backgroundColor:'#fff',padding:rMS(5),borderRadius:rMS(20)}}>
          {
            notifications.map((notification,index)=>{
              const dateIso = notification.CreatedAt;
              const formattedDate = dayjs(dateIso).format('DD MMM');
              return(
                <View key={index} style={{flexDirection:'row',gap:rMS(10),flexWrap:'nowrap',justifyContent:'flex-start',alignItems:'center',padding:rMS(10),borderBottomWidth:1,borderColor:'rgba(0,0,0,0.5)'}}>
                  <Image source={require('../images/logo/logo.png')} style={{width:rMS(10),height:rMS(40),borderRadius:rMS(20)}}/>
                  <Text style={{fontSize:14,fontFamily:poppinregular,flexGrow:1,flexShrink:1}}>{notification.Title}</Text>
                  <View style={{alignItems:'center',gap:rMS(5)}}>
                    {notification.IsRead === 0 ? <CircleSmall size={rMS(10)} color={primarycolor}/> : <CircleSmall size={rMS(20)} color={primarycolor} opacity={0}/>}
                    <Text style={{fontSize:rMS(12),fontFamily:poppinregular}}>{formattedDate}</Text>
                  </View>
                </View>
              );
            })
          }
        </ScrollView>
        <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
      </View>
    </PaperProvider>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingVertical:rMS(10),
        flex:1,
        paddingTop:height * 0.06,
        backgroundColor:'#F3F3F3',
        paddingHorizontal:rMS(10),
    },
});
export default Notification;

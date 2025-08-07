import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import React from 'react';
import { MapPin,Bell } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { useNavigation } from '@react-navigation/native';
import { VerifyExistNotificationNotRead } from '../functions/VerifyExistNotificationNotRead';
import { useSelector } from 'react-redux';
import { NotificationType } from '../Types/NotificationType';
import { RootState } from '../Redux/Store';
type props =NativeStackNavigationProp<ParametreScreen>;
const {height} = Dimensions.get('screen');
const Appheader = () => {
  const navigation = useNavigation<props>();
  const notifications:NotificationType[] = useSelector((state:RootState)=>state.NotificationsReducers);
  return (
      <View style={{justifyContent:'space-between',flexDirection:'row',marginBottom:10,paddingTop:height * 0.06,paddingHorizontal:10}}>
            <View style={{flexDirection:'row',gap:60,justifyContent:'center',alignItems:'center'}}>
                <View style={{padding:10,borderRadius:30,backgroundColor:'#fff'}}>
                <  MapPin size={25} strokeWidth={2}/>
                </View>
                <Text style={{fontSize:18,fontFamily:'Poppins-Regular',verticalAlign:'middle',opacity:0.5}}>Bouhafs Mohemd</Text>
            </View>
            <View>
              <TouchableOpacity style={{padding:10,borderRadius:30,backgroundColor:'#fff'}} onPress={()=>navigation.push('Notification')}>
                 <Bell size={25} strokeWidth={2}/>
              </TouchableOpacity>
              {VerifyExistNotificationNotRead(notifications) && <View style={{height:10,width:10,backgroundColor:'red',borderRadius:5,position:'absolute',left:'100%',transform:[{translateX:'-50%'}]}}/>}
            </View>
      </View>
  );
};

export default Appheader;

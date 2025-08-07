import { View, Text ,Image,TouchableOpacity,Dimensions} from 'react-native';
import React from 'react';
import { Plus } from 'lucide-react-native';
import { poppinbold,poppinregular,poppinsemibold ,primarycolor} from '../Constants/Constant';
import Animated, { FadeIn } from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Fooddetailsprops } from '../Types/Fooddetailsprops';
import { ParametreScreen } from '../Types/ParametreScreen';
import { addToAsyncStorage } from './addToAsyncStorage';
const {width} = Dimensions.get('screen');
const AnimatedTouchableopacity = Animated.createAnimatedComponent(TouchableOpacity);
type props={
  Fooddetailsinfos:Fooddetailsprops,
  navigation:NativeStackNavigationProp<ParametreScreen>
}
const addToAsync = (Fooddetailsinfos:Fooddetailsprops)=>{
  const type = Fooddetailsinfos.Types.length > 1 ? Fooddetailsinfos.Types[0].Type : null;
  addToAsyncStorage({Id:Fooddetailsinfos.Id,Name:Fooddetailsinfos.Name,Type:type,Quantite:1,IdType:Fooddetailsinfos.Types[0].id,Price:Fooddetailsinfos.Types[0].Price,Image:Fooddetailsinfos.Image});
};
const FoodCardList = ({Fooddetailsinfos,navigation}:props) => {
  return (
       <AnimatedTouchableopacity layout={FadeIn.delay(10000)} style={{width:width*0.45,justifyContent:'flex-start',backgroundColor:'#fff',padding:10,borderRadius:20}} onPress={()=>navigation.push('FoodDetails',{Fooddetailsinfos:Fooddetailsinfos})}>
          <Image source={{uri:Fooddetailsinfos.Image}} style={{width:150,height:120,alignSelf:'center'}} />
          <Text style={{fontSize:20,fontFamily:poppinbold,alignSelf:'center'}}>{Fooddetailsinfos.Name}</Text>
          <Text style={{fontSize:12,fontFamily:poppinregular,opacity:0.5,textAlign:'center',marginBottom:5}}>{Fooddetailsinfos.Description}</Text>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
            <Text style={{fontSize:14,fontFamily:poppinsemibold,color:primarycolor}}>{Fooddetailsinfos.Types[0].Price}</Text>
            <TouchableOpacity style={{width:30,height:30,borderRadius:15,backgroundColor:primarycolor,justifyContent:'center',alignItems:'center'}} onPress={()=>{addToAsync(Fooddetailsinfos)}}>
              <Plus size={20} color={'#fff'}/>
            </TouchableOpacity>
          </View>
        </AnimatedTouchableopacity>
  );
};
export default FoodCardList;

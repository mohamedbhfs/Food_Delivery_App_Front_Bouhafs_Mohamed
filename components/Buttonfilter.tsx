import { TouchableOpacity,Image } from 'react-native';
import React from 'react';
import Animated, { useAnimatedStyle, useDerivedValue } from 'react-native-reanimated';
import { withTiming } from 'react-native-reanimated';
type props= {
    infos:{
    title:string,
    image:number,
    },
   setfilter:React.Dispatch<React.SetStateAction<string>>,
   filter:string,
}
const Buttonfilter = ({infos,filter,setfilter}:props) => {
    const fontfamily = filter === infos.title ? 'Poppins-SemiBold' : 'Poppins-Regular';
    const background = useDerivedValue(()=>{
        return (filter === infos.title ? withTiming('#F6501B',{duration:100}) : withTiming('#fff',{duration:100}));
    });
    const textcolor = useDerivedValue(()=>{
        return (filter === infos.title ? withTiming('#fff',{duration:100}) : withTiming('#000',{duration:100}));
    });
    const animatedbackground = useAnimatedStyle(()=>{
       return ({
        backgroundColor:background.value,
       });
    });
    const animatedText = useAnimatedStyle(()=>{
        return ({
            color:textcolor.value,
        });
    });
  return (
        <Animated.View  style={[{padding:5,justifyContent:'center',borderRadius:20,backgroundColor:'#F6501B'},animatedbackground]}>
                   <TouchableOpacity style={{flexDirection:'row',justifyContent:'center',alignItems:'center',gap:5}} onPress={()=>{setfilter(infos.title)}}>
                     <Image source={infos.image} style={{width:30,height:30,borderRadius:15}}/>
                     <Animated.Text style={[{fontSize:16,fontFamily:fontfamily,color:'#fff'},animatedText]}>{infos.title}</Animated.Text>
                   </TouchableOpacity>
       </Animated.View>
  );
};

export default Buttonfilter;

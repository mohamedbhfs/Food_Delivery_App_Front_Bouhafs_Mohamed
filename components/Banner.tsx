import { View, Text ,Image, Dimensions} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ArrowRight } from 'lucide-react-native';
const {width}=Dimensions.get('screen');
const Banner = () => {
  return (
    <View style={{}}>
           <LinearGradient colors={['#EF7C06','#F6501B']} style={{marginTop:20,width:width*0.9,height:width*0.3,flexDirection:'row',borderRadius:20,padding:10,justifyContent:'flex-end',alignItems:'center',gap:10}}>
                 <Text style={{fontSize:24,fontFamily:'ScriptMTBold',color:'#fff'}}>Livraison Gratuit</Text>
                 <View style={{padding:5,backgroundColor:'#fff',borderRadius:20}}>
                   <ArrowRight size={24} color={'#F6501B'} />
                 </View>
           </LinearGradient>
           <Image source={require('../images/Imagebanner1.png')} style={{width:150,height:150,position:'absolute',left:'-4%',top:'-5%',transform:[{rotate:'21deg'}]}}/>
    </View>
  );
};

export default Banner;

import { View, Image,Text,Dimensions } from 'react-native';
import React from 'react';
import { SharedValue } from 'react-native-reanimated';
import { rMS } from '../functions/moderatescale';
const {width,height} =Dimensions.get('screen');
const OnboardingPage = ({infos}:{infos:{title:string,text:string,image:number},index:number,translatex:SharedValue<number>}) => {

  return (
    <View style={{width:width,height:height}}>
      <Image source={infos.image} style={{width:width,height:height*0.6}}/>
            <View style={{zIndex:rMS(20),justifyContent:'center',alignItems:'center',gap:rMS(10),padding:rMS(5)}}>
              <Text style={{fontSize:rMS(20),fontFamily:'Poppins-Bold'}}>{infos.title}</Text>
              <Text style={{fontFamily:'Poppins-Regular',fontSize:rMS(15),opacity:0.6,textAlign:'center'}}>{infos.text}</Text>
            </View>
            <View style={{position:'absolute',width:width*1.6,height:width*1.6,borderRadius:width*0.8,top:'85%',left:'50%',transform:[{translateX:'-50%'},{translateY:'-50%'}],backgroundColor:'#fff',zIndex:10}}/>
    </View>
  );
};

export default OnboardingPage;

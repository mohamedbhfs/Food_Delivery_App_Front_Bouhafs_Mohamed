import { View ,Text, Dimensions, TouchableOpacity} from 'react-native';
import React from 'react';
import OnboardingPage from './OnboardingPage';
import Animated, { interpolate, useAnimatedScrollHandler, useAnimatedStyle, useDerivedValue, useSharedValue } from 'react-native-reanimated';
import Element from '../components/Element';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import { rMS } from '../functions/moderatescale';
type props=NativeStackScreenProps<ParametreScreen,'Onboarding'>;
const data = [{
  title:'Les rois du burger',
  text:'les burgers les plus aime, sous toutes leurs formes',
  image:require('../images/onboarding6.jpg'),
  },
  {
    title:'Plats variés',
    text:'découvrez nos meilleurs plats – burgers, poutines, tacos, sandwichs…',
    image:require('../images/onboarding22.png'),
  },
  {
    title:'Livraison rapide',
    text:'Faites-vous livrer vos plats préférés en un rien de temps, où que vous soyez.',
    image:require('../images/onboarding_last.jpg'),
  },
  ];
const {width}=Dimensions.get('screen');
const Onboarding = ({navigation}:props) => {
  const translatex = useSharedValue(0);
  const onscroll = useAnimatedScrollHandler({
    onScroll:(event)=>{
      translatex.value = event.contentOffset.x;
    },
  }
  );
  const opacity = useDerivedValue(()=>{
    const opa = interpolate(
      translatex.value,
      [width,2 * width],
      [0,1]
    );
    return opa;
  });
  const animatedstylebutton = useAnimatedStyle(()=>{
    return ({
      opacity:opacity.value,
    });
  });
  const animatedstylenotbutton = useAnimatedStyle(()=>{
    return ({
      opacity:1 - opacity.value,
    });
  });
  const AnimatedToucable = Animated.createAnimatedComponent(TouchableOpacity);
  return (
      <View style={{flex:1,alignItems:'center'}}>
          <Animated.ScrollView horizontal pagingEnabled onScroll={onscroll} scrollEventThrottle={16} >
          {data.map((infos,index)=>{
            return <OnboardingPage infos={infos} index={index} key={index} translatex={translatex}/>
          })}
          </Animated.ScrollView>
            <View style={{position:'absolute',top:'90%',left:'70%',zIndex:rMS(20),justifyContent:'center'}}>
                       <Animated.View style={[{flexDirection:'row',justifyContent:'center',alignItems:'center',gap:rMS(10)},animatedstylenotbutton]}>
                          {
                            new Array(3).fill(null).map((_,index)=>{
                              return <Element index={index} key={index} translatex={translatex}/>
                            })
                          }
                        </Animated.View>
                        <AnimatedToucable onPress={()=>navigation.navigate('Singup')} style={[{position:'absolute',backgroundColor:'#F6501B',padding:10,borderRadius:20},animatedstylebutton]}>
                          <Text style={{fontSize:rMS(16),fontFamily:'ProtestRevolution-Regular',color:'#fff'}}>Commencer</Text>
                        </AnimatedToucable>
            </View>
      </View>
  );
};

export default Onboarding;

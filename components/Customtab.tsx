import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import {  CircleUser, House,ShoppingCart } from 'lucide-react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { primarycolor } from '../Constants/Constant';
const Customtab = ({state,navigation}:BottomTabBarProps) => {
  return (
    <View style={{width:'100%',flexDirection:'row',justifyContent:'space-between',paddingHorizontal:20,borderRadius:30,marginBottom:20,alignItems:'center',backgroundColor:'#fff', height:60,elevation:5}}>
      {state.routes.map((route,index)=>{
        const iconColor = state.index === index ? '#fff' : '#000';
        const backcolor = state.index === index ? primarycolor : 'transparent';
        return(
            <TouchableOpacity key={index} onPress={()=>navigation.navigate(route.name)} style={{padding:10,borderRadius:25,backgroundColor:backcolor}}>
                {route.name === 'Home' && (
                   <House size={30} color={iconColor} strokeWidth={2} />
                )}
                {route.name === 'Panier' && (
                   <ShoppingCart size={30} color={iconColor} strokeWidth={2} />
                )}
                {
                  route.name === 'Accountsetting' && (
                    <CircleUser size={30} color={iconColor} strokeWidth={2}  />
                  )
                }
            </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Customtab;

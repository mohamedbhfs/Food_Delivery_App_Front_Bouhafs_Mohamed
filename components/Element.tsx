import {Dimensions } from 'react-native';
import React from 'react';
import Animated, { Extrapolation, interpolate, interpolateColor, SharedValue, useAnimatedStyle } from 'react-native-reanimated';
const {width} =Dimensions.get('screen');
const Element = ({index,translatex}:{index:number,translatex:SharedValue<number>}) => {
    const animatedelement=useAnimatedStyle(()=>{
        const color=interpolateColor(
            translatex.value,
            [(index-1)*width,(index)*width,(index+1)*width],
            ['#D4D2CC','#F6501B','#D4D2CC']
        );
        const wid=interpolate(
            translatex.value,
            [(index-1)*width,(index)*width,(index+1)*width],
            [20,40,20],
            Extrapolation.CLAMP
        );
        return ({
            width:wid,
            backgroundColor:color,
        });
    });
  return (
    <Animated.View style={[{height:20,borderRadius:10},animatedelement]}/>
  );
};

export default Element;

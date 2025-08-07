import { Dimensions ,TouchableOpacity} from 'react-native';
import React from 'react';
import { poppinregular } from '../Constants/Constant';
import Animated, {  useAnimatedStyle, withTiming } from 'react-native-reanimated';
const {width} = Dimensions.get('screen');
type props={
    name:string,
    index:number,
    length:number,
    price:string,
    type:{name:string,index:number,price:string}|null,
    settype:React.Dispatch<React.SetStateAction<{name:string,index:number,price:string}|null>>
}
const ButtonFoodType = ({index,name,length,type,price,settype}:props) => {
    const animatedcolor = useAnimatedStyle(()=>{
        const color = (type !== null  && type.name === name) ? '#fff' : '#000';
        return({
            color:withTiming(color),
        });
    });
  return (
   <TouchableOpacity activeOpacity={1} style={{width:(width-20)/length,alignItems:'center'}} onPress={()=>{settype({name:name,index:index,price:price})}}>
                       <Animated.Text style={[{fontSize:20,fontFamily:poppinregular},animatedcolor]}>{name}</Animated.Text>
    </TouchableOpacity>
  );
};

export default ButtonFoodType;

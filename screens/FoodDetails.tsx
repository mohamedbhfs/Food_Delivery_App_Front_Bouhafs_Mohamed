import { Dimensions, Image, Text, TouchableOpacity,View ,ScrollView} from 'react-native';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ArrowLeft, Clock, Heart, Minus, Plus, Star, } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { poppinregular, poppinsemibold, primarycolor } from '../Constants/Constant';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import ButtonFoodType from '../components/ButtonFoodType';
import { ParametreScreen } from '../Types/ParametreScreen';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { addToAsyncStorage } from '../components/addToAsyncStorage';
import { rMS } from '../functions/moderatescale';
const {height,width} = Dimensions.get('screen');
type props=NativeStackNavigationProp<ParametreScreen,'FoodDetails'>;
type routeprops=RouteProp<ParametreScreen, 'FoodDetails'>;
const FoodDetails = () => {
  const params = useRoute<routeprops>().params.Fooddetailsinfos;
  const navigation = useNavigation<props>();
  const [quantite,setquantite] = useState(1);
  const [type,settype] = useState<{name:string,index:number,price:string}|null>(params.Types.length > 1 ? {name:params.Types[0].Type,index:0,price:params.Types[0].Price} : null );
  const animatedtranslate = useAnimatedStyle(()=>{
    return ({
        transform:[{
            translateX:0}],
    });
  });
  return (
    <View style={styles.Container}>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',position:'absolute',width:width,paddingTop:height * 0.06,paddingHorizontal:10,zIndex:1}}>
            <TouchableOpacity style={{padding:rMS(10),borderRadius:rMS(30),backgroundColor:'#fff'}} onPress={()=>navigation.pop()}>
                <ArrowLeft size={rMS(25)} strokeWidth={2}/>
            </TouchableOpacity>
            <TouchableOpacity style={{padding:rMS(10),borderRadius:rMS(30),backgroundColor:'#fff'}}>
                <Heart size={rMS(20)} strokeWidth={2}/>
            </TouchableOpacity>
        </View>
        <View style={{marginBottom:rMS(20)}}>
            <Image source={{uri:params.DetailImage}} style={{width:'100%',height:width*0.9,borderRadius:rMS(20)}}/>
        </View>
        <ScrollView style={{paddingHorizontal:rMS(10),flex:1}}>
            { params.Types.length > 1  &&
            (
             <View  style={{height:rMS(40),alignItems:'center',borderRadius:rMS(10),flexDirection:'row',backgroundColor:'#fff'}}>
                <Animated.View style={[{width:(width-rMS(20))/(params.Types.length),height:rMS(20),position:'absolute',backgroundColor:primarycolor,borderRadius:rMS(20)},animatedtranslate]}/>
                {params.Types.map((element,index)=>{
                    return (<ButtonFoodType key={index} index={index} name={element.Type}  length={params.Types.length} type={type} settype={settype} price={element.Price}  />);
                })}
            </View>
            )
            }
            <Text style={{fontSize:rMS(36),fontFamily:poppinsemibold,textAlign:'center'}}>{params.Name}</Text>
            <View style={{marginBottom:rMS(10)}}>
                <Text style={{fontSize:rMS(20),fontFamily:poppinsemibold}}>Description</Text>
                <Text style={{fontSize:rMS(14),fontFamily:poppinregular,opacity:0.5,lineHeight:rMS(21)}}>{params.Description}</Text>
            </View>
            <View style={{marginBottom:rMS(20)}}>
                <Text style={{fontSize:rMS(20),fontFamily:poppinsemibold}}>Ingredients</Text>
                <Text style={{fontSize:rMS(14),fontFamily:poppinregular,opacity:0.5,lineHeight:21}}>{params.Ingredients}</Text>
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-evenly',marginBottom:rMS(10)}}>
                <View style={{flexDirection:'row',gap:rMS(10),alignItems:'center',justifyContent:'center'}}>
                    <Star size={rMS(25)} color={primarycolor}/>
                    <Text style={{fontSize:rMS(14),fontFamily:poppinsemibold}}>4.5</Text>
                </View>
                <View style={{flexDirection:'row',gap:rMS(10),alignItems:'center',justifyContent:'center'}}>
                    <Clock size={rMS(20)} color={primarycolor}/>
                    <Text style={{fontSize:rMS(14),fontFamily:poppinsemibold}}>20-30 Min</Text>
                </View>
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',padding:10}}>
                <Text style={{fontSize:rMS(20),fontFamily:poppinsemibold}}>Quantite</Text>
                <View style={{padding:rMS(5),borderRadius:rMS(20),backgroundColor:'#fff',flexDirection:'row',gap:rMS(20)}}>
                    <TouchableOpacity style={{width:rMS(30),height:rMS(30),borderRadius:rMS(15),backgroundColor:'#f4f4f4',justifyContent:'center',alignItems:'center'}} onPress={()=>{
                        setquantite((quant)=>{
                            if(quant > 1){return --quant;}
                            else {return quant;}
                            });}}>
                        <Minus size={rMS(20)}/>
                    </TouchableOpacity>
                    <Text style={{fontSize:rMS(20),fontFamily:poppinsemibold}}>{quantite}</Text>
                    <TouchableOpacity style={{width:rMS(30),height:rMS(30),borderRadius:rMS(15),backgroundColor:primarycolor,justifyContent:'center',alignItems:'center'}} onPress={()=>setquantite((quant)=>++quant)}>
                        <Plus size={rMS(20)} color={'#fff'}/>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
          <View style={{width:width -rMS(10),flexDirection:'row',padding:rMS(10),marginHorizontal:rMS(10),justifyContent:'space-between',alignSelf:'center',backgroundColor:'#fff',borderRadius:rMS(20),position:'absolute',top:'90%'}}>
                <View style={{alignItems:'center'}}>
                    <Text style={{fontSize:rMS(16),fontFamily:poppinregular}}>Montant Total</Text>
                    <Text style={{fontSize:rMS(16),fontFamily:poppinsemibold,color:primarycolor}}>{type !==  null ?  parseInt(type.price) * quantite : params.Types[0].Price}</Text>
                </View>
                <TouchableOpacity style={{paddingHorizontal:rMS(10),paddingVertical:rMS(4),backgroundColor:primarycolor,borderRadius:rMS(20),justifyContent:'center',alignSelf:'center'}} onPress={()=>{
                    const prices = (params.Types.length > 1 && type != null) ? params.Types[type.index].Price : params.Types[0].Price;
                    addToAsyncStorage({Id:params.Id,Name:params.Name,IdType:type === null ? null : params.Types[type.index].id,Type:type === null ? null : type.name,Quantite:quantite,Image:params.Image,Price:prices });}}>
                    <Text style={{fontSize:rMS(20),fontFamily:poppinregular,color:'#fff'}}>Ajouter Au Panier</Text>
                </TouchableOpacity>
          </View>
    </View>
  );
};
const styles = StyleSheet.create({
    Container:{
        flex:1,
        backgroundColor:'#F4F4F4',
    },
});
export default FoodDetails;

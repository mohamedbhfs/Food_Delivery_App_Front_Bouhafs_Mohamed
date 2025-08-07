import { View, Text,Image, Dimensions } from 'react-native';
import React from 'react';
import { poppinregular,poppinsemibold, primarycolor } from '../Constants/Constant';
const {width} = Dimensions.get('screen');
type props={
    image:string,
    name:string,
    NbCommandes:{Type:string|null,Nb:number,Price:number}[],
}
const FoodPanier = ({image,name,NbCommandes}:props) => {
  return (
         <View style={{width:width*0.95,minHeight:80,paddingVertical:5,paddingHorizontal:5,borderRadius:20,backgroundColor:'#fff',flexDirection:'row',gap:10}}>
                <Image  source={{uri:image}} style={{width:80,height:80}}/>
                <View style={{flex:1}}>
                  <Text style={{fontSize:20,fontFamily:poppinsemibold,color:primarycolor}}>{name}</Text>
                  {
                    NbCommandes[0].Type !== null ? (
                      NbCommandes.map(({Nb,Price,Type},index)=>{
                        return (
                        <View style={{flex:1,justifyContent:'space-between',flexDirection:'row'}} key={index}>
                          <Text style={{fontSize:14,fontFamily:poppinregular,color:primarycolor}}>{Nb}X{Type}</Text>
                          <Text style={{fontSize:14,fontFamily:poppinsemibold}}>{Price * Nb}DA</Text>
                        </View>
                        );
                      })
                    ) : (
                       <View style={{flex:1,justifyContent:'space-between',flexDirection:'row'}} >
                          <Text style={{fontSize:14,fontFamily:poppinregular,color:primarycolor}}>{NbCommandes[0].Nb}X{name}</Text>
                          <Text style={{fontSize:14,fontFamily:poppinsemibold}}>{NbCommandes[0].Price * NbCommandes[0].Nb}DA</Text>
                        </View>
                    )
                  }
                </View>
        </View>
  );
};

export default FoodPanier;

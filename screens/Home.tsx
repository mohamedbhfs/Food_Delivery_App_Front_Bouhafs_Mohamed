import { View, StyleSheet ,ScrollView} from 'react-native';
import React, { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import Buttonfilter from '../components/Buttonfilter';
import FoodCardList from '../components/FoodCardList';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
import EncryptedStorage from 'react-native-encrypted-storage';
import { api } from '../src/api/api';
import { ActivityIndicator, PaperProvider } from 'react-native-paper';
import DialogError from '../components/DialogError';
import { Fooddetailsprops } from '../Types/Fooddetailsprops';
import { rMS } from '../functions/moderatescale';
const filtersdata = [
  {
    title:'Burger',
    image:require('../images/Imagebanner1.png'),
  },
  {
    title:'Poutine',
    image:require('../images/Poutine.png'),
  },{
    title:'Fries',
    image:require('../images/Fries.png'),
  },{
    title:'Sandwich',
    image:require('../images/Sandwich.png'),
  },
];
type props=NativeStackNavigationProp<ParametreScreen>;
const Home = () => {
  const navigation = useNavigation<props>();
  const [filter,setfilter] = useState('Burger');
  const [ShowErrorDialog,setShowErrorDialog] = useState(false);
  const [data,setdata] = useState<Fooddetailsprops[]|null>(null);
  const [loading,setLoading] = useState(false);
  useEffect(()=>{
    const getFoods = async()=>{
      setLoading(true);
      const acessToken = await EncryptedStorage.getItem('accessToken');
      console.log(filter);
      api.get('/food/getfoods',{
        headers:{
          Authorization:acessToken,
        },
        params:{
          categorie:filter,
        },
      }
      ).then((reponse)=>{
        setdata(reponse.data.foods);
        setLoading(false);

      }).catch(()=>{
        setShowErrorDialog(true);
      });
    };
    getFoods();
  },[filter]);
  return (
    <PaperProvider>
       {!loading && data!==null ? (
        <View style={styles.Container}>
        <View>
        <ScrollView horizontal style={{marginBottom:10}} showsHorizontalScrollIndicator={false}>
        <Banner key={1}/>
        </ScrollView>
        </View>
        <View style={{marginBottom:rMS(10)}}>
        <ScrollView horizontal contentContainerStyle={{gap:rMS(5)}} showsHorizontalScrollIndicator={false}>
          {filtersdata.map((infos,index)=>{
            return (
              <Buttonfilter key={index} infos={infos} filter={filter} setfilter={setfilter}/>
            );
          })}
        </ScrollView>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} >
          <View style={{flexDirection:'row',flexWrap:'wrap',gap:rMS(10)}}>
            {data.map((infos,index)=>{
              return <FoodCardList  Fooddetailsinfos={infos}  key={index} navigation={navigation} />;
            })}
          </View>
        </ScrollView>
        <DialogError ShowErrorDialog={ShowErrorDialog} setShowErrorDialog={setShowErrorDialog}/>
      </View>):(
        <View style={[styles.Container,{alignItems:'center',justifyContent:'center'} ]}>
          <ActivityIndicator size={rMS(30)} color='#000'/>
        </View>
      )}
    </PaperProvider>
  );
};
const styles = StyleSheet.create({
    Container:{
        paddingHorizontal:10,
        flex:1,
        backgroundColor:'#F4F4F4',
    },
});
export default Home;

import React, { useCallback, useEffect, useState } from 'react';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Onboarding from './screens/Onboarding';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './screens/Home';
import Panier from './screens/Panier';
import Customtab from './components/Customtab';
import Accountsetting from './screens/Accountsetting';
import Notification from './screens/Notification';
import FoodDetails from './screens/FoodDetails';
import { ParametreScreen } from './Types/ParametreScreen';
import logIn from './screens/logIn';
import Signup from './screens/Signup';
import { api } from './src/api/api';
import { InterceptorReponse } from './functions/InterceptorReponse';
import EncryptedStorage from 'react-native-encrypted-storage';
import { Provider } from 'react-redux';
import store from './Redux/Store';
import messaging from '@react-native-firebase/messaging';
import Appheader from './components/Appheader';
import { GetNotifications } from './functions/GetNotifications';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './Redux/Store';
import { Notificationpermission } from './components/PermissionNotification';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { isValidNotification } from './functions/ValidateNotificationTypeScript';
import { addNotification } from './Redux/NotificationsSlice';
import { useNetInfo } from '@react-native-community/netinfo';
import { View,Text } from 'react-native';
import { poppinregular } from './Constants/Constant';
const Stack = createNativeStackNavigator<ParametreScreen>();
const Tab = createBottomTabNavigator();
const AppHeaderComponent = () => <Appheader/>;
const MainTabs = () => {
  const dispatch = useDispatch<AppDispatch>();
  useFocusEffect(
    useCallback(()=>{
      console.log('execute');
      GetNotifications(dispatch);
    },[dispatch])
  );
  useEffect(()=>{
    const VerifyNotificationpermission = async ()=>{
      const IsAppled = await AsyncStorage.getItem('IsPermissionNotifcationAppled');
      if(IsAppled === null) {Notificationpermission();}
      const unsubscribe = messaging().onMessage(async(remoteMessage:FirebaseMessagingTypes.RemoteMessage) =>{
      const notification = remoteMessage.data;
      if(isValidNotification(notification)) {
        const IsRead = parseInt(notification.IsRead,10);
        dispatch(addNotification({IsRead:IsRead,Title:notification.Title,CreatedAt:notification.CreatedAt}));
      }
    });
    return unsubscribe;
    };
    VerifyNotificationpermission();
  },[dispatch]);
  return (
    <Tab.Navigator initialRouteName="Home" screenOptions={({})=>({
      header:AppHeaderComponent,
    })} tabBar={(props)=><Customtab {...props}/>}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Panier" component={Panier}/>
      <Tab.Screen name="Accountsetting" component={Accountsetting}/>
    </Tab.Navigator>
  );
};
 messaging().setBackgroundMessageHandler(async () => {});
const App = () => {
  const netInfo = useNetInfo();
  const [firstNavigate,setFirstNavigate] = useState<'MainTabs'|'logIn'|'Onboarding'|''>('');
  useEffect(()=>{
    const init = async()=>{
    const isFirstAccessToApp = await AsyncStorage.getItem('isFirstAccessToApp');
    if(!isFirstAccessToApp) {
      setFirstNavigate('Onboarding');
    }
    else {
    api.post('/user/verifyrefreshtoken').then(async (reponse)=>{
      if(reponse.data.msg === 'less then 24 hours') {
        await EncryptedStorage.setItem('accessToken',reponse.data.token);
      }
      setFirstNavigate('MainTabs');
    }).catch(()=>{
      setFirstNavigate('logIn');
    });
    };
   };
    init();
    InterceptorReponse();
   },[]);
  if (netInfo.isConnected === null || netInfo.isConnected === undefined) {
    return null;
  }
  if (!netInfo.isConnected){
    return (
    <View>
      <Text style={{fontSize:30,fontFamily:poppinregular}}>Pas de connexions</Text>
    </View>
    );
  }
  else {
    return (
    <Provider store={store}>
      <NavigationContainer>
        {firstNavigate !== '' && ( <Stack.Navigator initialRouteName={firstNavigate} screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Onboarding" component={Onboarding} />
          <Stack.Screen name="Notification" component={Notification}  />
          <Stack.Screen name="FoodDetails" component={FoodDetails} />
          <Stack.Screen name="logIn" component={logIn} />
          <Stack.Screen name="Singup" component={Signup} />
        </Stack.Navigator>)}
      </NavigationContainer>
    </Provider>
  );
  }
};

export default App;

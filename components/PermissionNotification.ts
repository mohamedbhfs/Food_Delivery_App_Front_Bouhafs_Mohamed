
import { PermissionsAndroid,Platform } from 'react-native';
import  messaging  from '@react-native-firebase/messaging';
import { AuthorizationStatus } from '@react-native-firebase/messaging';
import { AddToken } from '../functions/AddToken';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const Notificationpermission = async ()=>{
   AsyncStorage.setItem('IsPermissionNotifcationAppled','true');
   console.log('execution de fonction de verification');
   if (Platform.OS === 'ios') {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === AuthorizationStatus.AUTHORIZED ||
      authStatus === AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('iOS Authorization status:', authStatus);
      const token = await messaging().getToken();
      if (token) {
        AsyncStorage.setItem('fcmToken',token);
        AddToken(token);
        console.log('FCM Token:', token);
        // You can store this token in your backend/database
      } else {
        console.log('Failed to get FCM token');
      }
    } else {
      console.log('iOS Permission not granted');
    }

  } else if (Platform.OS === 'android') {
    if (Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Android Notification permission granted');
        const token = await messaging().getToken();
         if (token) {
        AsyncStorage.setItem('fcmToken',token);
        AddToken(token);
        console.log('FCM Token:', token);
        // You can store this token in your backend/database
      } else {
        console.log('Failed to get FCM token');
      }
      } else {
        console.log('Android Notification permission denied');
      }
    } else {
      console.log('No permission needed for Android API < 33');
      const token = await messaging().getToken();
      if (token) {
        AsyncStorage.setItem('fcmToken',token);
        AddToken(token);
        console.log('FCM Token:', token);
        // You can store this token in your backend/database
      } else {
        console.log('Failed to get FCM token');
      }
    }
  }
};

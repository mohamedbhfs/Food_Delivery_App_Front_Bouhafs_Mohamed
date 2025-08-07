import { initializeApp, getApps } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyDOOxjcWizV44tY241XiChyL2MDteWdLK8',
  authDomain: 'monapp-e513d.firebaseapp.com',
  projectId: 'monapp-e513d',
  storageBucket: 'monapp-e513d.firebasestorage.app',
  messagingSenderId: '976495103052',
  appId: '1:976495103052:android:f6c73d45c2103f621a78e9',
};

export const firebaseApp = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApps()[0];

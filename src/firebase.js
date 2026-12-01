import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyALOjSAib1n0693JmEmXIQ7JLIu7UR5-JY',
  authDomain: 'nammasalon-39e16.firebaseapp.com',
  projectId: 'nammasalon-39e16',
  storageBucket: 'nammasalon-39e16.firebasestorage.app',
  messagingSenderId: '31052997543',
  appId: '1:31052997543:web:029340821c8097e5ca0c82',
  measurementId: 'G-VHNLGKCR5W',
};

export const app = initializeApp(firebaseConfig);

export let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyCmJeykcLrwPNzsbsQ9FMr4jWOHvoY26Yc',
  authDomain: 'orbita-76bdf.firebaseapp.com',
  projectId: 'orbita-76bdf',
  storageBucket: 'orbita-76bdf.firebasestorage.app',
  messagingSenderId: '199334252709',
  appId: '1:199334252709:web:645e530f15a942b4387d4c',
  measurementId: 'G-WPRXZJJ17P',
};

// Initialize Firebase Authentication (and Analytics when supported in browser)
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {});
}

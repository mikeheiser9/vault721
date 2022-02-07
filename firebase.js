import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

export const firebaseConfig = {
  apiKey: 'AIzaSyBfgKX5Z5h7Qhe2YQIWGebqo1aMBmjmcP4',
  authDomain: 'vault721-f04b9.firebaseapp.com',
  databaseURL: 'https://vault721-f04b9-default-rtdb.firebaseio.com',
  projectId: 'vault721-f04b9',
  storageBucket: 'vault721-f04b9.appspot.com',
  messagingSenderId: '108381622757',
  appId: '1:108381622757:web:c3c7a46667c89ccaa85f0c',
  measurementId: 'G-95D9GTXF1P',
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);
export { db, auth };

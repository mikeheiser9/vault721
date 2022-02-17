import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// export const firebaseConfig = {
//   apiKey: 'AIzaSyBfgKX5Z5h7Qhe2YQIWGebqo1aMBmjmcP4',
//   authDomain: 'vault721-f04b9.firebaseapp.com',
//   databaseURL: 'https://vault721-f04b9-default-rtdb.firebaseio.com',
//   projectId: 'vault721-f04b9',
//   storageBucket: 'vault721-f04b9.appspot.com',
//   messagingSenderId: '108381622757',
//   appId: '1:108381622757:web:c3c7a46667c89ccaa85f0c',
//   measurementId: 'G-95D9GTXF1P',
// };

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);
export { db, auth };

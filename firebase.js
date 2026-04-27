import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const buildPlaceholderId = 'vault721-build-placeholder';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'build-placeholder-key',
  authDomain:
    process.env.NEXT_PUBLIC_AUTH_DOMAIN || `${buildPlaceholderId}.firebaseapp.com`,
  databaseURL:
    process.env.NEXT_PUBLIC_DATABASE_URL ||
    `https://${buildPlaceholderId}-default-rtdb.firebaseio.com`,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || buildPlaceholderId,
  storageBucket:
    process.env.NEXT_PUBLIC_STORAGE_BUCKET ||
    `${buildPlaceholderId}.appspot.com`,
  messagingSenderId:
    process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID || '000000000000',
  appId: process.env.NEXT_PUBLIC_APP_ID || '1:000000000000:web:000000000000',
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID || 'G-PLACEHOLDER',
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);
export { db, auth };

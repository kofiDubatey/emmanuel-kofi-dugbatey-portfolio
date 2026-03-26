import { initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

type FirebaseConfig = FirebaseOptions & {
  firestoreDatabaseId?: string;
};

const config = firebaseConfig as FirebaseConfig;

function hasRequiredFirebaseConfig(value: FirebaseConfig) {
  return Boolean(value.apiKey && value.appId && value.authDomain && value.projectId);
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (hasRequiredFirebaseConfig(config)) {
  app = initializeApp(config);
  auth = getAuth(app);
  db = config.firestoreDatabaseId
    ? getFirestore(app, config.firestoreDatabaseId)
    : getFirestore(app);
} else {
  console.warn('Firebase config is incomplete. Admin auth and contact storage are disabled.');
}

export { app, auth, db };

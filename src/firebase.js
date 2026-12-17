import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAX4Tls2YMM40Li4f67jXqaXqXXYUuK3N0",
  authDomain: "my-react-app-95be3.firebaseapp.com",
  projectId: "my-react-app-95be3",
  storageBucket: "my-react-app-95be3.firebasestorage.app",
  messagingSenderId: "224246555036",
  appId: "1:224246555036:web:d4b98dd792020fc78de859"
};

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const auth = getAuth(app)

export { db, auth }
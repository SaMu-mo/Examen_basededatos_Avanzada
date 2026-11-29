import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyB3LqHzRgLJInRNzAARwRaS6nFOZPmTh8Q',
  authDomain: 'ministock-31a00.firebaseapp.com',
  projectId: 'ministock-31a00',
  storageBucket: 'ministock-31a00.firebasestorage.app',
  messagingSenderId: '801945480775',
  appId: '1:801945480775:web:425c068eff88444a54cb62',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDxx1az7FuSBs8P9nFOHgo3QCr7aY-Kr64',
  authDomain: 'almagiardini-web-2026-19b4.firebaseapp.com',
  projectId: 'almagiardini-web-2026-19b4',
  storageBucket: 'almagiardini-web-2026-19b4.firebasestorage.app',
  messagingSenderId: '721803653736',
  appId: '1:721803653736:web:8eceeb119698f80edb01dd'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const ADMIN_EMAILS = new Set([
  'almagiardiniweb@gmail.com',
  'almagiardini.bologna@gmail.com'
]);

export const SERVICES = [
  'Potatura e siepi',
  'Manutenzione giardini',
  'Progettazione del verde',
  'Prato e aiuole',
  'Pulizia stagionale',
  'Interventi su richiesta'
];

export const REQUEST_STATUSES = [
  'Nuova',
  'In valutazione',
  'Preventivo inviato',
  'Intervento programmato',
  'Completata',
  'Annullata'
];

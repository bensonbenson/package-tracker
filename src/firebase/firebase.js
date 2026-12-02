import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  collection,
  deleteDoc,
  doc,
  updateDoc,
  setDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const firebaseApp = initializeApp(firebaseConfig);

const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);

export const packageCollection = collection(db, 'packages');

// Add a package to firestore
// Using 'setDoc' instead of 'addDoc' so we can manage the document id
export const addPackage = async (name, trackingNum, carrier) => {
  const id = crypto.randomUUID();
  const date = new Date();

  const packageItem = {
    id: id,
    name: name,
    timestamp: date,
    carrier: carrier,
    trackingNum: trackingNum,
    delivered: false,
  };

  try {
    await setDoc(doc(db, 'packages', id), packageItem);
  } catch (e) {
    console.log(`Error adding: ${e}`);
  }
};

// Deletes a package
export const deletePackage = async (packageItem) => {
  try {
    await deleteDoc(doc(db, 'packages', packageItem.id));
  } catch (e) {
    console.log(`Error deleting: ${e}`);
  }
};

// Flips 'delivered' status of package
export const updatePackageDeliveredStatus = async (packageItem) => {
  try {
    await updateDoc(doc(db, 'packages', packageItem.id), {
      delivered: !packageItem.delivered,
    });
  } catch (e) {
    console.log(`Error updating: ${e}`);
  }
};

// Modifies package item
export const updatePackageItem = async (packageItem) => {
  try {
    await updateDoc(doc(db, 'packages', packageItem.id), {
      name: packageItem.name,
      carrier: packageItem.carrier,
      trackingNum: packageItem.trackingNum,
    });
  } catch (e) {
    console.log(`Error updating: ${e}`);
  }
};

export { auth, db };

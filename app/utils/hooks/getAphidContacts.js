import {
  doc,
  updateDoc,
  setDoc,
  getFirestore,
  collection,
  onSnapshot,
  query,
  getDocs,
  where,
} from 'firebase/firestore';
import {getApp} from 'firebase/app';
export const getAphidContacts = async data => {
  const app = getApp();
  const firestore = getFirestore(app);
  let checkValid = true;
  return new Promise(async resolve => {
    const isUnique = query(
      collection(firestore, 'users'),
      where('phone', '>', ''),
    );
    var contactsArray = [];
    getDocs(isUnique)
      .then(querySnapshot => {
        querySnapshot.forEach(doc => {
          contactsArray.push(doc.data());
          // checkValid = false;
        });
      })
      .finally(res => {
        resolve(contactsArray);
      });
  });
};

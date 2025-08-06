import {useEffect, useState} from 'react';
import firestore from '@react-native-firebase/firestore';
// import storage from '@react-native-firebase/storage';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import {useAuthentication} from './useAuthentication';
import RNFS from 'react-native-fs';

const useProfile = () => {
  const {user} = useAuthentication();
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setProfile(null);
      return undefined;
    }
    setProfileLoading(true);
    const profileRef = firestore().collection('users').doc(user.uid);
    const unsubscribe = profileRef.onSnapshot(
      profileDoc => {
        if (profileDoc.exists && profileDoc.data()?.name === undefined) {
          updateUserProfile({
            name: user.displayName,
            role: 'Controller',
            phone: '',
            description: '',
            emailVerified: user.emailVerified,
          });
        }
        setProfile(profileDoc.data());
        setProfileLoading(false);
      },
      error => {
        setProfileError(error);
        setProfileLoading(false);
      },
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const updateUserProfile = async newData => {
    const currentUser = auth().currentUser;
    if (currentUser) {
      const profileRef = firestore().collection('users').doc(currentUser.uid);
      await profileRef.update(newData);
    }
  };

  const getProfile = async id => {
    const profileRef = firestore().collection('users').doc(id);
    const docSnap = await profileRef.get();
    return docSnap.exists ? docSnap.data()?.deleteArchive : null;
  };

  const addProfile = async data => {
    const profileRef = firestore().collection('users').doc(data.uid);
    await profileRef.set(data, {merge: true});
  };

  const removeProfileImage = async () => {
    const currentUser = auth().currentUser;
    if (currentUser) {
      await currentUser.updateProfile({photoURL: ''});
    }
  };

  const updateProfileImage = async (imageName, uri) => {
    try {
      const user = auth().currentUser;
      if (!user) {
        throw new Error('User is not authenticated');
      }

      // Read the image file from the local filesystem
      const imageFile = await RNFS.readFile(uri, 'base64');

      // Upload the image to Firebase Storage
      const storageRef = storage().ref(imageName);
      const uploadTask = storageRef.putString(imageFile, 'base64', {
        contentType: 'image/jpeg', // Adjust the content type according to your image type
      });

      uploadTask.on(
        'state_changed',
        snapshot => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log(`Upload is ${progress}% done`);
        },
        error => {
          console.error('Upload error:', error);
        },
        async () => {
          const downloadURL = await storageRef.getDownloadURL();

          // Update Firestore document with the new image URL
          await firestore()
            .collection('users')
            .doc(user.uid)
            .update({photoURL: downloadURL});

          // Update user's profile photoURL
          await user.updateProfile({photoURL: downloadURL});
        },
      );
    } catch (error) {
      console.error('Error updating profile image:', error);
    }
  };

  const validUsername = async username => {
    const isUnique = await firestore()
      .collection('users')
      .where('username', '==', username)
      .get();
    return isUnique.empty;
  };

  return {
    profile,
    updateUserProfile,
    addProfile,
    profileLoading,
    profileError,
    validUsername,
    updateProfileImage,
    removeProfileImage,
    getProfile,
  };
};

export default useProfile;

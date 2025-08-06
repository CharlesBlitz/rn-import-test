import {useState, useEffect} from 'react';
import {Alert, Platform} from 'react-native';
// import {
//   isAvailableAsync,
//   AppleAuthenticationScope,
//   signInAsync,
// } from 'expo-apple-authentication';
// import {digestStringAsync, CryptoDigestAlgorithm} from 'expo-crypto';
import {OAuthProvider, updateProfile} from 'firebase/auth';

async function login() {
  // const { updateProfile } = useProfile();
  const state = Math.random().toString(36).substring(2, 15);
  const rawNonce = Math.random().toString(36).substring(2, 10);
  const requestedScopes = [
    // AppleAuthenticationScope.FULL_NAME,
    // AppleAuthenticationScope.EMAIL,
  ];

  try {
    // const nonce = await digestStringAsync(
    //   CryptoDigestAlgorithm.SHA256,
    //   rawNonce,
    // );

    // const appleCredential = await signInAsync({
    //   requestedScopes: [
    //     AppleAuthenticationScope.FULL_NAME,
    //     AppleAuthenticationScope.EMAIL,
    //   ],
    //   state,
    //   nonce,
    // });

    console.log('AUTH RESPONSE APPLE');
    // console.log(appleCredential);

    // const {identityToken, email, fullName} = appleCredential;

    // if (!identityToken) {
    //   throw new Error('No identity token provided.');
    // }

    const provider = new OAuthProvider('apple.com');

    provider.addScope('email');
    provider.addScope('fullName');

    const credential = provider.credential({
      // idToken: identityToken,
      rawNonce,
    });

    // const displayName = fullName
    //   // ? `${fullName.givenName} ${fullName.familyName}`
    //   : undefined;

    // console.log(displayName);

    return [credential];
  } catch (error) {
    throw error;
  }
}

// console.log(displayName);

export default function useAppleAuthentication() {
  const [authenticationLoaded, setAuthenticationLoaded] = useState(false);

  useEffect(() => {
    async function checkAvailability() {
      try {
        // const available = await isAvailableAsync();
        const available = true;

        setAuthenticationLoaded(available);
      } catch (error) {
        Alert.alert('Error', error?.message);
      }
    }

    if (Platform.OS === 'ios' && !authenticationLoaded) {
      checkAvailability();
    }
  }, []);

  return [authenticationLoaded, login];
}

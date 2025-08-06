// import React,{useEffect} from 'react'
// import * as Facebook from 'expo-auth-session/providers/facebook';
// import Constants from 'expo-constants';
// import { ResponseType } from 'expo-auth-session';
// import { getAuth, FacebookAuthProvider, signInWithCredential } from 'firebase/auth';
// import axios from 'axios'
// import { facebookAccessToken } from '../../lib/endpoints';
// const facebookLogin = () => {
//   const [request, response, promptAsync] = Facebook.useAuthRequest({
//     clientId: Constants.manifest.extra.facebookAppId,
//     responseType: ResponseType.Code,
//   })
//   const getAccessToken = async (code) => {
//     const redirectUri = Constants.manifest.extra.firebaseRedirectUri;
//     const appId = Constants.manifest.extra.facebookAppId;
//     const appSecret = Constants.manifest.extra.facebookAppSecret;
//     const verifier = request?.codeVerifier
//     const { data } = await axios({
//         url: `${facebookAccessToken}${appId}&redirect_uri=${redirectUri}&client_secret=${appSecret}&grant_type=authorization_code&code_verifier=${verifier}&code=${code}`,
//         method: 'get',
//     });
//     const auth = getAuth();
//       const credential = FacebookAuthProvider.credential(data.access_token);
//        await  signInWithCredential(auth, credential);
    
//   }
//   useEffect(() => {
//     if (response?.type === 'success') {
//       const {code} = response?.params;
//           getAccessToken(code)
// }
//   }, [response]);
//   return promptAsync
// }
// export default facebookLogin;
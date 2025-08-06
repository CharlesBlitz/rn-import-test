import React, {createContext, useContext, useState, useEffect} from 'react';
import auth from '@react-native-firebase/auth';

const defaultAuthState = [
  true, // loading
  null, // user
  () => {}, // updateRuntimeUser
];

const AuthContext = createContext([true, null, () => {}]);

const AuthProvider = ({children}) => {
  const [authState, setAuthState] = useState([true, null, () => {}]);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(user => {
      setAuthState([false, user, () => {}]);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export {useAuth};
export default AuthProvider;

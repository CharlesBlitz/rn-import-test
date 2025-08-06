import React, {createContext, useState} from 'react';

export const FirestoreAuthContext = createContext({
  currentUser: {},
  setCurrentUser: value => {},
});

const FirestoreContextProvider = ({children}) => {
  const [currentUser, setCurrentUser] = useState({});

  return (
    <FirestoreAuthContext.Provider value={{currentUser, setCurrentUser}}>
      {children}
    </FirestoreAuthContext.Provider>
  );
};

export default FirestoreContextProvider;

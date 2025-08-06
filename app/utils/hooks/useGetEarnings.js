import {useEffect, useState} from 'react';
import {getApp} from 'firebase/app';
import {useAuthentication} from './useAuthentication';
import {ref, onValue} from 'firebase/database';
import auth from "@react-native-firebase/auth";
import database from "@react-native-firebase/database";
const useEarningsHook = () => {
  const {user} = useAuthentication();

  const [earningsLoad, setEarningsLoad] = useState(true);
  const [earningsData, setEarningsData] = useState([]);
  function getFormattedDate(date) {
    let year = date.getUTCFullYear();
    let month = (1 + date.getMonth()).toString().padStart(2, '0');
    let day = date.getDate().toString();

    return month + '/' + day + '/' + year;
  }
  useEffect(() => {
    const reference = database().ref(`users/${user?.uid}/earnings/`);

    const onValueChange = reference.on('value', snapshot => {
      if (snapshot.exists()) {
        var graphArray = [];
        Object.entries(snapshot.val()).forEach(([key, val]) => {
          graphArray.push({
            date: getFormattedDate(new Date(key / 1000000)),
            epochTime: key,
            Value: val,
          });
        });
        setEarningsData(graphArray);
      }
    });

    setEarningsLoad(false);

    return () => {
      reference.off('value', onValueChange);
      setEarningsData([]);
    };
  }, [user?.uid]);

  return {
    earningsData,
    earningsLoad,
  };
};

export default useEarningsHook;

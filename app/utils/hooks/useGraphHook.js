import { useEffect, useState } from 'react';
import database from '@react-native-firebase/database';
import { useAuthentication } from './useAuthentication';
import auth from "@react-native-firebase/auth";

const useGraphHook = () => {
  const { user } = useAuthentication();
  const [graphLoad, setGraphLoad] = useState(true);
  const [graphData, setGraphData] = useState([0, 0, 0, 0, 0, 0, 0]);

  function getFormattedDate(date) {
    let month = (1 + date.getMonth()).toString().padStart(2, '0');
    let day = date.getDate().toString();

    return month + '/' + day;
  }

  const filterSum = (graphArray) => {
    var sum = graphArray.reduce((r, o) => {
      r[o.date] = r[o.date] || { date: o.date, Value: 0 };
      r[o.date].Value += +o.Value;
      return r;
    }, {});
    return sum;
  };

  useEffect(() => {
    const reference = database().ref(`users/${auth()?.currentUser?.uid}/earnings`);

    const onValueChange = snapshot => {
      if (snapshot.exists()) {
        var graphArray = [];
        Object.entries(snapshot.val()).reduce((newObj, [key, val]) => {
          graphArray.push({
            ['date']: getFormattedDate(new Date(key / 1000000)),
            ['Value']: val,
          });
        }, {});
        var result = filterSum(graphArray);
        setGraphData(result);
        setGraphLoad(false);
      }
    };

    reference.on('value', onValueChange);

    return () => {
      reference.off('value', onValueChange);
      setGraphData([0, 0, 0, 0, 0, 0, 0]);
    };
  }, [user?.uid]);

  return {
    graphData,
    graphLoad,
  };
};

export default useGraphHook;

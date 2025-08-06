import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import colors from '../../config/colors';
import {ScreenWidth, scale} from '../../config/CommonStyles';

export default function DashboardAnalytics(props) {
  let currentDate = new Date().getDate();
  let currentMonth = new Date().getMonth() + 1;
  let currentYear = new Date().getFullYear();

  const chartConfig = {
    color: () => colors.green,
    backgroundColor: colors.black0A,
    backgroundGradientFrom: colors.black0A,
    backgroundGradientTo: colors.black0A,
    labelColor: () => `rgba(169, 169, 169, 0.5)`
  };

  const checkMonth = month => (month < 10 ? `0${month}` : `${month}`);
  const getDay = i => {
    if (currentDate - i <= 0) {
      let pastDate = new Date(currentYear, currentMonth - 1, currentDate);
      pastDate.setDate(pastDate.getDate() - i);
      return pastDate.getDate();
    } else {
      return currentDate - i;
    }
  };
  const getMonth = i => {
    if (currentDate - i <= 0) {
      return checkMonth(currentMonth - 1);
    } else {
      return checkMonth(currentMonth);
    }
  };

  const [monthlyLabels, setMonthlyLabels] = useState([
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May'
  ]);
  const [weeklyLabels, setWeeklyLabels] = useState([
    '05/01',
    '05/08',
    '05/15',
    '05/22',
    '05/28'
  ]);
  const [dailyLabels, setDailyLabels] = useState([
    `${getMonth(6)}/${getDay(6)}`,
    `${getMonth(5)}/${getDay(5)}`,
    `${getMonth(4)}/${getDay(4)}`,
    `${getMonth(3)}/${getDay(3)}`,
    `${getMonth(2)}/${getDay(2)}`,
    `${getMonth(1)}/${getDay(1)}`,
    `${getMonth(0)}/${getDay(0)}`
  ]);
  const [timePeriod, setTimePeriod] = useState('Daily');
  const getData = () => {
    var data = Object.entries(props.graphData).flat();


    var dataSet = [0, 0, 0, 0, 0, 0, 0];
    data.map((item, index) => {
      var value = dailyLabels.indexOf(item);
      if (value != -1) {
        dataSet[value] = data[index + 1].Value;
      }
    });
    return dataSet;
  };
  return (
    <View style={styles.earningsGraphContainer}>
      <LineChart
        data={{
          labels: dailyLabels,

          datasets: [
            {
              data: getData()
            }
          ]
        }}
        bezier
        height={250 * scale}
        width={ScreenWidth + 60}
        chartConfig={chartConfig}
        withHorizontalLines={false}
        withVerticalLines={false}
        withHorizontalLabels={false}
        withDots={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  earningsGraphContainer: {
    marginTop: '5%',
    marginBottom: '2%',
    justifyContent: 'center',
    alignItems: 'center'
  }
});

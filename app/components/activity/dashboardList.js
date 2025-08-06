import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import colors from '../../config/colors';
import ActivityItem from './ActivityItem';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);

const DashboardList = props => {
  return (
    <View style={styles.listContainer}>
      {props.activityItems.map(item => (
        <ActivityItem
          key={Math.random()}
          dashboard={props?.dashboard}
          companyName={'Nucleus'}
          dateOfSale={item.date}
          logo={'logo'}
          epochTime={item.epochTime}
          navigation={props.navigation}
          amount={parseFloat(item.Value).toFixed(2)}
        />
      ))}
    </View>
  );
};

export default DashboardList;

const styles = StyleSheet.create({
  flatListContainer: {
    flexGrow: 1,
    backgroundColor: colors.black0A,
    width: screenWidth,
  },
  listContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

import database from '@react-native-firebase/database';

export const setDashboard = async userId => {
  const reference = database().ref('/dashboards/' + `chad/earnings/${userId}`);
  try {
    await reference.set({
      day1: 200,
      day2: 400,
      day3: 100,
      day4: 500,
      day5: 600,
      day6: 100,
      day7: 200,
      totalEarn: 1200,
    });
    console.log('Dashboard data successfully set');
  } catch (error) {
    console.error('Error setting dashboard data:', error);
  }
};

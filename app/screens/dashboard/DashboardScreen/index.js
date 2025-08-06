import React, {useEffect, useState} from 'react';
import {Alert, Image, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import auth from '@react-native-firebase/auth';
import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import LoadingOverlay from '../../../components/LoadingOverlay';
import DashboardAnalytics from '../../../components/dashboard/DashboardAnalytics';
import SwitchArrowIcoV2 from '../../../assets/icons/switchArrowIcoV2';
import AphidTextLogoWhiteSVG from '../../../assets/icons/aphidTextLogoWhite';
import DashboardList from '../../../components/activity/dashboardList';
import routes from '../../../navigation/routes';
import styles from './styles';
import database from '@react-native-firebase/database';
import useProfile from '../../../utils/hooks/useProfile';
import useGraphHook from '../../../utils/hooks/useGraphHook';
import DimContainer from '../../../components/general/dimContainer';
import useEarningsHook from '../../../utils/hooks/useGetEarnings';
import ToolTip from '../../../components/general/ToolTip';
import {dashboardToolTipText} from '../../../config/constants';
import {scale} from '../../../config/CommonStyles';
import images from '../../../config/images';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import InfoSVG from '../../../assets/icons/infoIco';
import {fetchInstalledTools} from '../../../lib/thunk/marketplaceThunk';
import {useDispatch, useSelector} from 'react-redux';
import {BlobIcon} from '../../../assets/icons/BlobIcon';
// import {images} from "../../../config/images";

const DashboardScreen = () => {
  const navigation = useNavigation();
  const {updateUserProfile, profile} = useProfile();
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('balance');
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [totalTimeSaved, setTotalTimeSaved] = useState('00:00:00');
  const [checkEmail, setCheckEmail] = useState(false);
  const [showPopover, setShowPopover] = useState({first: false});
  const {graphData} = useGraphHook();
  const {earningsData, earningsLoad} = useEarningsHook();
  const user = useSelector(state => state.userAuth.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const onValueChange = database()
      .ref('users/' + `${auth()?.currentUser?.uid}/earnings/`)
      .on('value', snapshot => {
        if (snapshot.exists()) {
          const values = Object.values(snapshot.val());
          const sum = values.reduce(
            (accumulator, value) => accumulator + value,
            0,
          );
          setTotalEarnings(sum);
          calculateTimeSaved(sum);
        }
      });
    return () => {
      database()
        .ref('users/' + `${auth()?.currentUser?.uid}/earnings/`)
        .off('value', onValueChange);
    };
  }, []);

  useEffect(() => {
    const fetchStorage = async () => {
      const bottomToolTip = await getDataStorage('dashboardChange');
      if (bottomToolTip) {
        setShowPopover(prevState => ({
          ...prevState,
          first: false,
        }));
      } else {
        setShowPopover(prevState => ({
          ...prevState,
          first: true,
        }));
      }
      setLoading(false);
    };
    fetchStorage();
    return () => {
      setShowPopover({first: false});
    };
  }, []);
  useEffect(() => {
    // dispatch(fetchInstalledTools());
    // dispatch(fetchClones());
  }, []);
  function calculateTimeSaved(sum) {
    var hours = Math.floor(sum / 60);
    var minutes = Math.floor(sum % 60);
    var seconds = Math.floor((sum / 60) % 60);

    if (hours < 10) {
      hours = '0' + hours;
    }
    if (minutes < 10) {
      minutes = '0' + minutes;
    }
    if (seconds < 10) {
      seconds = '0' + seconds;
    }
    setTotalTimeSaved(hours + ':' + minutes + ':' + seconds);
    return hours + ':' + minutes + ':' + seconds;
  }

  const switchViews = viewName => {
    setView(viewName);
  };

  const showBalanceView = () => (
    <>
      <DimContainer showPopover={showPopover} style={styles.showContainer}>
        <View style={{width: '30%'}}>
          <Text style={styles.earningsTotalText}>Balance</Text>
        </View>
        <View style={styles.switchToggleContainer}>
          <Text
            style={styles.earningsTotal}
            onPress={() => navigation.navigate(routes.DASHBOARD_DETAILS)}>
            {'$' + totalEarnings.toFixed(2) + ' '}
            <Text style={styles.currencyText}>USD</Text>
          </Text>
          <TouchableOpacity
            onPress={() => switchViews('credits')}
            disabled={showPopover.first ? true : false}
            style={styles.switchToggle}>
            <SwitchArrowIcoV2 scale={scale} />
          </TouchableOpacity>
        </View>
      </DimContainer>
      {showPopover.first && (
        <View style={styles.PopoverStyle}>
          <ToolTip
            setShowPopover={setShowPopover}
            showPopover={showPopover}
            popupOverText={dashboardToolTipText}
            left={false}
            upLeft={false}
            upRight={true}
            margin={0}
            onToolTipPress={() => setToolTip()}
          />
        </View>
      )}
      {showPopover.second && (
        <View style={styles.PopoverStyle}>
          <ToolTip
            setShowPopover={setShowPopover}
            showPopover={showPopover}
            popupOverText={
              <>
                Click{' '}
                <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                  Balance
                </Text>{' '}
                to view your earnings in detail
              </>
            }
            left={false}
            upLeft={true}
            margin={0}
            onToolTipPress={() => setToolTip()}
          />
        </View>
      )}
      <DimContainer showPopover={showPopover}>
        <Text style={styles.earningsSubText}>
          The amount of money your Clones have earned you in the network.
        </Text>
      </DimContainer>
    </>
  );
  const setToolTip = () => {
    storeDataStorage('dashboardChange', true).then(async () => {
      if (showPopover.second) {
        setShowPopover(prevState => ({
          ...prevState,
          second: false,
        }));
        return;
      }
      if (!showPopover.first) {
        setShowPopover(prevState => ({
          ...prevState,
          first: true,
        }));
      } else {
        setShowPopover(prevState => ({
          ...prevState,
          first: false,
          second: true,
        }));
      }
    });
  };
  const showTimeSavedView = () => (
    <>
      <View style={styles.showContainer}>
        <View style={{width: '30%'}}>
          {/*<Text style={styles.earningsTotalText} />*/}
          <Text
            style={{
              ...styles.earningsTotalText,
            }}>
            Timesheet
          </Text>
        </View>
        <View style={styles.switchToggleContainer}>
          <Image source={images.clockin} style={styles.clockimg} />
          <View style={styles.timeContainer}>
            {/*<Text style={styles.earningsTotalText}>Time Saved</Text>*/}
            <Text style={styles.timeTotal}>{totalTimeSaved}</Text>
          </View>
          <TouchableOpacity
            onPress={() => switchViews('abion')}
            style={styles.switchToggle}>
            <SwitchArrowIcoV2 scale={scale} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.earningsSubText}>
        "Time Saved" tracks the total amount of time your{'\n'}Clones have saved
        you from manual labor.
      </Text>
    </>
  );
  const showCreditsView = () => (
    <>
      <View style={styles.showContainer}>
        <View style={{width: '30%'}}>
          <Text
            style={{
              ...styles.earningsTotalText,
            }}>
            Credits
          </Text>
        </View>
        <View style={{...styles.switchToggleContainer, width: '40%'}}>
          <BlobIcon width={26 * scale} height={26 * scale} />
          <View style={styles.timeContainer}>
            <Text style={{...styles.timeTotal, fontSize: 20 * scale}}>35</Text>
          </View>
          <TouchableOpacity
            onPress={() => switchViews('timeSaved')}
            style={styles.switchToggle}>
            <SwitchArrowIcoV2 scale={scale} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.earningsSubText}>
        Credits are used to power tasks in the ecosystem.
      </Text>
    </>
  );
  const renderDataset = view => {
    switch (view) {
      case 'abion':
        return showBalanceView();
      case 'timeSaved':
        return showTimeSavedView();
      case 'credits':
        return showCreditsView();
      default:
        return showBalanceView();
    }
  };

  const showDashboardActivity = () => {
    if (earningsData.length > 0) {
      return (
        <View
          style={{
            width: '100%',
          }}>
          <DashboardList
            activityItems={earningsData.slice(0, 6)}
            navigation={navigation}
            dashboard={true}
            datestring={graphData}
            // refreshFunc={fetchAllData()}
            loading={loading}
          />
          {/* <ActivityItem
            companyName={displayProperty(latest2.length - 1, 'representative')}
            dateOfSale={datestring(
              new Date(displayProperty(latest2.length - 1, 'datetime'))
            )}
            logo={'logo'}
            amount={getEarnings(displayProperty(latest2.length - 1, 'price'))}
          />
          <ActivityItem
            companyName={displayProperty(latest2.length - 2, 'representative')}
            dateOfSale={datestring(
              new Date(displayProperty(latest2.length - 2, 'datetime'))
            )}
            logo={'logo'}
            amount={getEarnings(displayProperty(latest2.length - 2, 'price'))}
          /> */}
        </View>
      );
    } else if (earningsLoad == false && earningsData.length == 0) {
      return (
        <Text style={styles.noRecentActivity}>
          Your activity will appear here
        </Text>
      );
    }
  };
  const verifyEmail = async () => {
    await auth()?.currentUser?.sendEmailVerification();
    setCheckEmail(true);
    Alert.alert(
      'Check Your Email',
      'Email verification link sent to your email address. Check your Spam/Junk folders if you do not see the email in your inbox.',
    );
  };
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          {auth()?.currentUser?.emailVerified === false &&
            checkEmail === false && (
              <View style={styles.verifyEmailContainer}>
                <Text style={[styles.verifyTitle, {marginLeft: 10}]}>
                  Verify your email address
                </Text>
                <TouchableOpacity
                  style={styles.verifyEmailButton}
                  onPress={() => verifyEmail()}>
                  <Text style={[styles.verifyTitle, styles.verifyEmailText]}>
                    Verify
                  </Text>
                </TouchableOpacity>
              </View>
            )}

          <Content style={[styles]}>
            <DimContainer showPopover={showPopover}>
              <View style={styles.logoContainer}>
                <AphidTextLogoWhiteSVG style={styles.aphidTextLogo} />
                <View style={styles.logoContainer}>
                  <TouchableOpacity
                    style={{marginRight: 10}}
                    onPress={() => {
                      setToolTip();
                    }}>
                    <InfoSVG style={styles.info} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate(routes.SETTINGS);
                    }}>
                    {user?.avtar ? (
                      <Image
                        source={{
                          uri: user?.avtar && user.avtar,
                        }}
                        style={styles.defaultImageStyle}
                        resizeMode="cover"
                      />
                    ) : (
                      <Image
                        source={images.profileImage}
                        style={styles.defaultImageStyle}
                        resizeMode="cover"
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </DimContainer>
            <View style={styles.earningsDataContainer}>
              {renderDataset(view)}
            </View>
            {/* <View style={styles.earningsDataContainer}>{dashboardDataListener()}</View> */}
            {/* <Image source={images.aphidLogoWhite} /> */}
            <DimContainer showPopover={showPopover}>
              <DashboardAnalytics graphData={graphData} />
              <View style={styles.gridInfoContainer}>
                <View style={styles.gridTextContainer}>
                  <Text style={styles.gridActivityTitle}>
                    Recent Clone Activity
                  </Text>
                  <Text
                    style={styles.seeAllText}
                    onPress={() =>
                      !showPopover.first && navigation.navigate(routes.ACTIVITY)
                    }>
                    See All
                  </Text>
                </View>

                <View>{showDashboardActivity()}</View>
              </View>
            </DimContainer>
          </Content>
        </>
      )}
    </Container>
  );
};

export default DashboardScreen;

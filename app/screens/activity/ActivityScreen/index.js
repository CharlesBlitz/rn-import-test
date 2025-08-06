import React, {useEffect, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {
  activityToolTipText,
  activityTopToolTipText,
} from '../../../config/constants';
import colors from '../../../config/colors';
import images from '../../../config/images';
import styles from './styles';
// import ABionIcoSmSVG from '@assets/icons/abionIcoSm';
import ToolTip from '../../../components/general/ToolTip';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import DimContainer from '../../../components/general/dimContainer';
import useEarningsHook from '../../../utils/hooks/useGetEarnings';
import useProfile from '../../../utils/hooks/useProfile';
import InfoSVG from '../../../assets/icons/infoIco';
import {FilterIcon} from '../../../assets/icons/FilterIcon';
import {scale, ScreenWidth, ScreenHeight} from '../../../config/CommonStyles';
import {ActivityCardItem} from '../../../components/activity/ActivityCardItem';

const ActivityScreen = () => {
  const navigation = useNavigation();
  const {updateUserProfile, profile} = useProfile();
  // const [showPopover, setShowPopover] = useState(false);
  const [showPopover, setShowPopover] = useState({
    first: false,
    // second: false,
  });
  const [loading, setLoading] = useState(true);
  const [queue, setQueue] = useState(0);
  const [earningsHistory, setEarningsHistory] = useState([]);
  const [showTip, setTip] = useState(false);
  const {earningsData} = useEarningsHook();
  const [nucleusIsRunning, setNucleusIsRunning] = useState(false);

  useEffect(() => {
    if (profile && profile.nucleusStartTime) {
      setNucleusIsRunning(true);
      console.log(nucleusIsRunning);
    }
    if (nucleusIsRunning) {
      setQueue(1);
    } else {
      setQueue(0);
    }
    console.log(nucleusIsRunning);
  }, [profile, nucleusIsRunning, queue]);

  useEffect(() => {
    const fetchStorage = async () => {
      const bottomToolTip = await getDataStorage('activityBottom');
      const activityTopToolTip = await getDataStorage('activityTop');
      if (bottomToolTip) {
        setShowPopover(prevState => ({
          ...prevState,
          first: false,
        }));
      }
      if (!activityTopToolTip && bottomToolTip) {
        setShowPopover(prevState => ({
          ...prevState,
          first: false,
          second: false,
        }));
      }
      if (!activityTopToolTip && !bottomToolTip) {
        setShowPopover(prevState => ({
          ...prevState,
          first: true,
        }));
      }
      setLoading(false);
    };
    fetchStorage();
  }, []);

  const setToolTip = () => {
    if (!showPopover.first) {
      setShowPopover(prevState => ({
        ...prevState,
        first: true,
      }));
    } else {
      setShowPopover(prevState => ({
        ...prevState,
        first: false,
      }));
    }
    // setterToolTip(showPopover, 'activityBottom', true, res => {
    //   setShowPopover(prev => ({...prev, first: false, second: false}));
    // });
    // else {
    //   setterToolTip(showPopover, 'activityTop', false, res => {
    //     setShowPopover(res);
    //   });
    // }
  };
  const activityData = [
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Completed',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '32.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Running',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '8.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Idle',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '17.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Failed',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '--',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Completed',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '109.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Running',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '10.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Idle',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '10.00',
    },
    {
      toolName: 'Nucleus',
      toolImage: images.nucleusWoman,
      status: 'Failed',
      cloneName: 'Samanta Clone 1',
      cloneImage: images.clonePortrait,
      payout: '--',
    },
  ];
  const renderItem = ({item, index}) => (
    <ActivityCardItem key={index.toString()} task={item} index={index} />
  );
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <View style={{flex: 1}}>
          <View style={styles.statContainer}>
            <DimContainer showPopover={showPopover} style={styles.statContent}>
              <View
                style={{
                  alignSelf: 'flex-end',
                  marginBottom: 50 * scale,
                  marginRight: '5%',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setToolTip();
                  }}>
                  <InfoSVG />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={{alignSelf: 'flex-end', marginRight: '5%'}}
                onPress={() => {}}>
                <FilterIcon />
              </TouchableOpacity>
              <View style={styles.statContent}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: '100%',
                    paddingHorizontal: '5%',
                  }}>
                  <Text style={styles.sheetTitle}>Environment</Text>
                  <Text style={{...styles.sheetTitle, marginLeft: -50 * scale}}>
                    Status
                  </Text>
                  <Text style={styles.sheetTitle}>Payout</Text>
                </View>
                <FlatList
                  data={activityData}
                  renderItem={renderItem}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={{paddingBottom: 20}}
                  style={{flexGrow: 1, width: '100%'}}
                  refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={() => {}} />
                  }
                />
              </View>
            </DimContainer>
          </View>
        </View>
      )}
      {showPopover.first && (
        <View style={styles.popOverStyleFirst}>
          <ToolTip
            setShowPopover={setShowPopover}
            showPopover={showPopover}
            onToolTipPress={() => setToolTip()}
            popupOverText={
              <>
                <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                  Activity
                </Text>{' '}
                displays the status of your Clones actively working tasks for
                you in the Network
              </>
            }
          />
        </View>
      )}
    </Container>
  );
};

export default ActivityScreen;

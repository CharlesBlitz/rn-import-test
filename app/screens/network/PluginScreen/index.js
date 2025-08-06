import React, {useEffect, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import DashboardAnalytics from '../../../components/dashboard/DashboardAnalytics';
import ComingModal from '../../../components/general/ComingModal';
import ToolTip from '../../../components/general/ToolTip';
import DimContainer from '../../../components/general/dimContainer.js';
import useGraphHook from '../../../utils/hooks/useGraphHook.js';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import {apteraPluginText} from '../../../config/constants';
import styles from './styles';
import images from '../../../config/images';
import routes from '../../../navigation/routes';
import Button from '../../../components/general/Button';
import {scale} from '../../../config/CommonStyles';
import {useDispatch, useSelector} from 'react-redux';
import {addToolToClone} from '../../../lib/thunk/marketplaceThunk';
import {LogoNetworkSmall} from '../../../assets/icons/LogoNetworkSmall';

const PluginScreen = props => {
  const navigation = useNavigation();
  const {graphData} = useGraphHook();
  const [loading, setLoading] = useState(true);
  const [showPopover, setShowPopover] = useState({first: false});
  const [isComing, setIsComing] = useState(false);
  const dispatch = useDispatch();

  const installedTools = useSelector(state => state.marketplace.installedTools);

  const {
    hostName,
    selectedCloneImage,
    selectedNameOfClone,
    selectedHost,
    selectedCloneDetails,
    selectedCloneStatusMessage,
    tool_id,
  } = props?.route?.params || {};

  useEffect(() => {
    const fetchStorage = async () => {
      const bottomToolTip = await getDataStorage('pluginBottom');
      setShowPopover(prevState => ({
        ...prevState,
        first: !bottomToolTip,
      }));
      setLoading(false);
    };
    fetchStorage();
  }, []);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const goToWarningScreen = () => {
    navigation.navigate(routes.WARNING);
  };

  const setToolTip = () => {
    storeDataStorage('pluginBottom', true).then(() => {
      setShowPopover(prevState => ({
        ...prevState,
        first: false,
      }));
    });
  };

  const navigateToSuccessScreen = () => {
    navigation.navigate(routes.SUCCESS, {
      tool_id: tool_id,
      selectedNameOfClone: selectedNameOfClone,
      cloneImage: selectedCloneImage,
    });
  };

  const handleButtonPress = () => {
    if (tool_id && installedTools.includes(tool_id)) {
    } else if (tool_id) {
      dispatch(
        addToolToClone({tool_id: tool_id, callback: navigateToSuccessScreen}),
      );
    }
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={styles.content}>
            <DimContainer showPopover={showPopover}>
              <View style={styles.cloneInfoContainer}>
                <View>
                  <Image
                    source={selectedCloneImage}
                    style={styles.cloneImage}
                  />
                  <View style={styles.developerContainer}>
                    <Text style={styles.cloneTitle}>{selectedNameOfClone}</Text>
                    {selectedNameOfClone === '3Commas' && (
                      <TouchableOpacity onPress={goToWarningScreen}>
                        <Image
                          source={images.warning}
                          style={styles.warningImage}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                  <View style={{...styles.developerContainer, marginTop: 15}}>
                    <View style={{marginRight: 5}}>
                      <LogoNetworkSmall
                        height={17 * scale}
                        width={17 * scale}
                      />
                    </View>
                    <Text style={styles.creatorText}> Host: {hostName}</Text>
                    <Image
                      source={images.verifiedLogo}
                      style={styles.checkImage}
                    />
                  </View>
                  <View style={styles.developerContainer}>
                    <Button
                      title={
                        installedTools.includes(tool_id)
                          ? 'Open in Clones'
                          : 'Add'
                      }
                      color={
                        installedTools.includes(tool_id) ? 'white' : 'green'
                      }
                      commonStyles={{width: 'auto', minWidth: 100 * scale}}
                      onPress={handleButtonPress}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.pluginContainer}>
                <View style={styles.gradientBtn}>
                  {/* {nucleusIsRunning ? (
                <GradientButtonBorder
                  disable = {showPopover.first ? true : false}
                  onPress={() => setNucleusIsRunning(false)}
                  title="Install"
                  color1={"#00F8BE"}
                  color2={"#00F8BE"}
                />
              ) : (
                <GradientButtonBorderDark
                  disable = {showPopover.first ? true : false}
                  onPress={() => setNucleusIsRunning(true)}
                  title="Remove"
                  color1={"#0A0A0A"}
                  color2={"#0A0A0A"}
                />
              )} */}
                </View>
              </View>
            </DimContainer>
            {showPopover.first && (
              <View style={styles.popOverStyleFirst}>
                <ToolTip
                  setShowPopover={setShowPopover}
                  showPopover={showPopover}
                  popupOverText={apteraPluginText}
                  left={false}
                  upLeft={true}
                  onToolTipPress={setToolTip}
                />
              </View>
            )}
            <DimContainer showPopover={showPopover}>
              <View style={styles.infoContainer}>
                {/*  <Text style={styles.aBionText}>0 aBion for Installation</Text>*/}
                {/*<Text style={styles.aBionText}>0 aBion per summon</Text>*/}
              </View>
              <Text style={styles.descriptionText}>{selectedCloneDetails}</Text>
              <Text style={styles.descriptionText}>
                {selectedCloneStatusMessage}
              </Text>
              <View style={styles.screenshotContainer}>
                <Text style={styles.screenshotTitle}>Preview!</Text>
                <ScrollView
                  horizontal={true}
                  style={styles.screenshotPhotoContainer}>
                  {/* <Image source={images.screenshot} style={styles.screenshot} />
                <Image source={images.screenshot} style={styles.screenshot} />
                <Image source={images.screenshot} style={styles.screenshot} />
                <Image source={images.screenshot} style={styles.screenshot} /> */}
                </ScrollView>
              </View>
              {selectedNameOfClone === 'Nucleus' && (
                <View style={styles.earningDataContainer}>
                  <Text style={styles.earningsTitle}>Earnings</Text>
                  <DashboardAnalytics graphData={graphData} />
                </View>
              )}
            </DimContainer>
          </Content>
        </>
      )}
      <ComingModal isVisible={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default PluginScreen;

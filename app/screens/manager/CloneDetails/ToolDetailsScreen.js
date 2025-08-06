import React, {useState, useEffect} from 'react';
import {Image, View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import DashboardAnalytics from '../../../components/dashboard/DashboardAnalytics';
import ComingModal from '../../../components/general/ComingModal';
import ToolTip from '../../../components/general/ToolTip';
import DimContainer from '../../../components/general/dimContainer.js';
import useProfile from '../../../utils/hooks/useProfile';
import useGraphHook from '../../../utils/hooks/useGraphHook.js';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import {apteraPluginText} from '../../../config/constants';
import styles from './styles';
import images from '../../../config/images';
import routes from '../../../navigation/routes';
import colors from '../../../config/colors';
import Button from '../../../components/general/Button';
import {scale} from '../../../config/CommonStyles';
import {useDispatch, useSelector} from 'react-redux';
import {
  addToolToClone,
  getToolById,
  removeToolFromClone,
} from '../../../lib/thunk/marketplaceThunk';
import {removeProtocolAndWWW} from '../../../utils/uiHelpers';
import {resetToolById} from '../../../lib/slice/marketplaceSlice';
import InfoSVG from '../../../assets/icons/infoIco';

export const ToolDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute(); // Получение данных из params
  const dispatch = useDispatch();

  // Извлекаем tool_id из route.params
  const {tool_id} = route.params;

  // Данные из хранилища Redux
  const toolById = useSelector(state => state.marketplace.toolById);
  const isLoading = useSelector(state => state.marketplace.isLoading);

  const [showPopover, setShowPopover] = useState({first: false});
  const [isComing, setIsComing] = useState(false);
  const [isInstalled, setIsInstalled] = useState(
    toolById?.is_installed || false,
  );

  // Запрашиваем данные по tool_id при монтировании компонента
  useEffect(() => {
    if (tool_id) {
      dispatch(getToolById({id: tool_id}));
    }
  }, [dispatch, tool_id]);

  useEffect(() => {
    const fetchStorage = async () => {
      const bottomToolTip = await getDataStorage('pluginBottom');
      setShowPopover(prevState => ({
        ...prevState,
        first: !bottomToolTip,
      }));
    };
    fetchStorage();
  }, []);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const goToWarningScreen = () => {
    navigation.navigate(routes.WARNING);
  };

  const navigateToSuccessScreen = () => {
    navigation.navigate(routes.SUCCESS, {
      tool_id: toolById.id,
      selectedNameOfClone: toolById.name,
      cloneImage: toolById.image_url,
    });
  };

  const setToolTip = () => {
    storeDataStorage('pluginBottom', true).then(() => {
      setShowPopover(prevState => ({
        ...prevState,
        first: false,
      }));
    });
  };

  const handleButtonPress = () => {
    navigation.navigate(routes.WEBVIEW, {
      selectedWebURL: toolById.link,
      image: toolById.image_url,
    });
  };

  const handleRemovePress = () => {
    dispatch(
      removeToolFromClone({
        tool_id: toolById.id,
        callback: () => setIsInstalled(false),
      }),
    );
  };

  const handleAddPress = () => {
    dispatch(
      addToolToClone({
        tool_id: toolById.id,
        callback: () => setIsInstalled(true),
      }),
    );
  };

  if (isLoading || !toolById) {
    return <LoadingOverlay />;
  }

  return (
    <Container>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '90%',
          height: 70,
        }}>
        <BackButton
          props={navigation}
          action={() => {
            navigation.goBack();
            dispatch(resetToolById());
          }}
        />
        <TouchableOpacity
          style={{alignSelf: 'flex-end', paddingRight: 20 * scale}}
          onPress={prevState => {
            setShowPopover({...prevState, first: true});
          }}>
          <InfoSVG />
        </TouchableOpacity>
      </View>
      <Content style={styles.content}>
        <DimContainer showPopover={showPopover}>
          <View style={styles.cloneInfoContainer}>
            <View>
              {toolById.image_url ? (
                <Image
                  source={{uri: toolById.image_url}}
                  style={styles.cloneImage}
                />
              ) : (
                <Image source={images.noImage} style={styles.noneImage} />
              )}
              <View style={styles.developerContainer}>
                <Text style={styles.cloneTitle}>{toolById.name}</Text>
                {toolById.name === '3Commas' && (
                  <TouchableOpacity onPress={goToWarningScreen}>
                    <Image
                      source={images.warning}
                      style={styles.warningImage}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <View
                style={{
                  ...styles.developerContainer,
                  marginBottom: 10 * scale,
                }}>
                <Text style={styles.creatorText}>
                  Host: {removeProtocolAndWWW(toolById.link)}
                </Text>
                {true && (
                  <Image
                    source={images.verifiedLogo}
                    style={styles.checkImage}
                  />
                )}
              </View>
              {/*{isInstalled ? (*/}
              <View
                style={{
                  width: '95%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Button
                  title={'Use'}
                  color={'black'}
                  commonStyles={{
                    width: 'auto',
                    minWidth: 140 * scale,
                    borderWidth: 1,
                    borderColor: colors.gray,
                  }}
                  textStyles={{color: colors.white}}
                  onPress={handleButtonPress}
                />
                <Button
                  title={'Remove'}
                  color={'redFF'}
                  commonStyles={{
                    width: 'auto',
                    minWidth: 140 * scale,
                    borderWidth: 1,
                    borderColor: colors.gray,
                  }}
                  textStyles={{color: colors.white}}
                  onPress={handleRemovePress}
                />
              </View>
              {/*) : (*/}
              {/*  <View style={styles.developerContainer}>*/}
              {/*    <Button*/}
              {/*      title={'Add'}*/}
              {/*      color={'white'}*/}
              {/*      commonStyles={{width: 'auto', minWidth: 100 * scale}}*/}
              {/*      onPress={handleAddPress}*/}
              {/*    />*/}
              {/*  </View>*/}
              {/*)}*/}
            </View>
          </View>
          <View style={styles.pluginContainer}>
            <View style={styles.gradientBtn} />
          </View>
        </DimContainer>

        {showPopover.first && (
          <View style={styles.popOverStyleFirst}>
            <ToolTip
              setShowPopover={setShowPopover}
              showPopover={showPopover}
              popupOverText={
                <>
                  Click{' '}
                  <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                    Connect to Host
                  </Text>{' '}
                  to add this listing to the{' '}
                  <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                    Added
                  </Text>{' '}
                  filter in Network
                </>
              }
              left={false}
              upLeft={true}
              onToolTipPress={setToolTip}
            />
          </View>
        )}

        <DimContainer showPopover={showPopover}>
          <Text style={styles.descriptionText}>{toolById.description}</Text>
          <Text style={styles.descriptionText}>
            {toolById.pricing_by_wording}
          </Text>
          <View style={styles.screenshotContainer}>
            <Text style={styles.environmentTitle}>
              Clones configured for this Environment:
            </Text>
            <ScrollView
              horizontal={true}
              style={styles.screenshotPhotoContainer}>
              <Image source={images.clonePortrait} style={styles.screenshot} />
            </ScrollView>
          </View>

          {toolById.name === 'Nucleus' && (
            <View style={styles.earningDataContainer}>
              <Text style={styles.earningsTitle}>Earnings</Text>
              <DashboardAnalytics graphData={toolById.graphData} />
            </View>
          )}
        </DimContainer>
      </Content>
      <ComingModal isVisible={isComing} close={toggleIsComing} />
    </Container>
  );
};

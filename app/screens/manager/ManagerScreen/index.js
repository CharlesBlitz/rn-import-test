import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View, Text, FlatList} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ComingModal from '../../../components/general/ComingModal';
import routes from '../../../navigation/routes';
import {
  clonesScreenToolTip,
  clonesScreenToolTip_1,
  clonesScreenToolTip_2,
} from '../../../config/constants';
import ToolTip from '../../../components/general/ToolTip';
import {getDataStorage, storeDataStorage} from '../../../utils/functions';
import styles from './styles';
import DimContainer from '../../../components/general/dimContainer';
import InfoSVG from '../../../assets/icons/infoIco';
import {useDispatch, useSelector} from 'react-redux';
import {fetchMarketplaceData} from '../../../lib/thunk/marketplaceThunk';
import colors from '../../../config/colors';
import {CloneCard} from '../../../components/manager/CloneCard';
import {scale} from '../../../config/CommonStyles';

const ClonesHomeScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [isComing, setIsComing] = useState(false);
  const [showPopover, setShowPopover] = useState(false);
  const clonesData = useSelector(state => state.clones.aIClones);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchStorage = async () => {
      const bottomToolTip = await getDataStorage('managerHome');
      if (bottomToolTip) {
        setShowPopover(false);
      } else {
        setShowPopover(false);
      }
      setLoading(false);
    };
    fetchStorage();
  }, []);

  // useEffect(() => {
  //   dispatch(
  //     fetchMarketplaceData({
  //       path: 'free-tools',
  //       params: {limit: 3, offset: 3},
  //     }),
  //   );
  // }, [dispatch]);

  const setToolTip = () => {
    storeDataStorage('managerHome', true).then(async () => {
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

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };
  const renderCloneCard = ({item, isEven}) => (
    <CloneCard
      id={item.id}
      image={item.image}
      description={item.description || 'No description available'}
      name={item.name}
      environment={item.environment || 'No environment information'}
      isEven={isEven} // Теперь `isEven` будет передаваться корректно
    />
  );
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <View style={styles.contentContainer}>
          <View style={styles.headerContainer}>
            <View style={styles.headerTopRow}>
              <View style={{alignSelf: 'flex-end'}}>
                <TouchableOpacity
                  onPress={() => setShowPopover({first: true, second: false})}>
                  <InfoSVG style={styles.info} />
                </TouchableOpacity>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-end',
                marginBottom: 20 * scale,
              }}>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => {
                  navigation.navigate(routes.ADDCLONE);
                }}>
                <Text style={styles.addButtonText}>Add New Clone</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{flex: 1}}>
            <DimContainer showPopover={showPopover}>
              <FlatList
                data={clonesData}
                renderItem={({item, index}) =>
                  renderCloneCard({item, isEven: index % 2 === 0})
                }
                keyExtractor={(item, index) => index.toString()}
                numColumns={2} // Отображаем два элемента в одной строке
                columnWrapperStyle={styles.doubleCardContainer} // Стили для обертки строки
                contentContainerStyle={{paddingBottom: 20 * scale}} // Дополнительные стили
              />
            </DimContainer>
            {showPopover.second && (
              <View style={styles.PopoverSecondStyle}>
                <ToolTip
                  setShowPopover={setShowPopover}
                  showPopover={showPopover.first}
                  popupOverText={
                    <>
                      Click on a Clone to manage your{' '}
                      <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                        Bot
                      </Text>
                    </>
                  }
                  left={false}
                  upLeft={true}
                  middle={false}
                  upRight={false}
                  onToolTipPress={setToolTip}
                />
              </View>
            )}
          </View>
          <Text
            style={{
              color: colors.gray,
              fontSize: 9 * scale,
              textAlign: 'center',
              marginTop: 10 * scale,
              paddingHorizontal: 22 * scale,
            }}>
            {
              'To run Clones automatically, upgrade to a Pro subscription and run trained actions on a Desktop. You can view the automated Clones on the “Activity” page in the mobile app'
            }
          </Text>

          {showPopover.first && (
            <View style={styles.PopoverFirstStyle}>
              <ToolTip
                setShowPopover={setShowPopover}
                showPopover={showPopover.first}
                popupOverText={
                  <>
                    <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                      Clones
                    </Text>{' '}
                    display your digital bots.
                    {'\n'}
                    Your Clones work in various environments in{' '}
                    <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                      Network
                    </Text>
                  </>
                }
                left={false}
                middle={true}
                upLeft={false}
                upRight={false}
                margin={0}
                onToolTipPress={setToolTip}
              />
            </View>
          )}
        </View>
      )}

      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default ClonesHomeScreen;

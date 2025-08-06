import React, {useEffect, useMemo, useState, useCallback} from 'react';
import {Text, TouchableOpacity, View, FlatList, Image} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../components/general/Container';
import TextField from '../../../components/general/TextField';
import ComingModal from '../../../components/general/ComingModal';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ToolCard from '../../../components/aptera/ToolCard';

import {
  apteraBottomText,
  apteraParametersText,
} from '../../../config/constants';
import routes from '../../../navigation/routes';
import styles from './styles';
import colors from '../../../config/colors';
import ToolTip from '../../../components/general/ToolTip';
import {getAllDataStorage, getDataStorage} from '../../../utils/functions';
import {setterToolTip} from '../../../utils/hooks/setToolTip';
import DimContainer from '../../../components/general/dimContainer';
import {
  fetchMarketplaceData,
  fetchMoreMarketplaceData,
} from '../../../lib/thunk/marketplaceThunk';
import {useDispatch, useSelector} from 'react-redux';
import {scale} from '../../../config/CommonStyles';
import {FilterIcon} from '../../../assets/icons/FilterIcon';
import InfoSVG from '../../../assets/icons/infoIco';
import images from '../../../config/images';

const PAGE_SIZE = 12; // page size constant

const NetworkHomeScreen = () => {
  const navigation = useNavigation();
  const [showPopover, setShowPopover] = useState({
    first: false,
    second: false,
  });
  const [showSecondPopover, setShowSecondPopover] = useState(false);
  const [isComing, setIsComing] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState(''); // Для дебаунса
  const dispatch = useDispatch();

  const loading = useSelector(state => state.marketplace.isLoading);
  const loadingMore = useSelector(
    state => state.marketplace.isToolsListLoading,
  );
  const installedTools = useSelector(state => state.marketplace.installedTools);
  const toolsList = useSelector(state => state.marketplace.toolsList);
  const toolsListTotal = useSelector(state => state.marketplace.toolsListTotal);
  const [currentPage, setCurrentPage] = useState(1); // Текущая страница
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Дебаунс для поля поиска
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 1000); // 1 секунда

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  // Fetch data on component mount and search input changes
  useEffect(() => {
    const fetchMarketplace = () => {
      dispatch(
        fetchMarketplaceData({
          page_size: PAGE_SIZE,
          page: 1,
          search: debouncedSearchText,
        }),
      );
    };

    setCurrentPage(1); // Сбрасываем страницу при изменении поискового текста
    fetchMarketplace(); // Выполняем запрос на первой загрузке экрана и при изменении поиска
  }, [debouncedSearchText, dispatch]);

  // Функция для загрузки дополнительной страницы
  const loadMoreData = useCallback(() => {
    if (isLoadingMore || toolsList.length >= toolsListTotal) {
      return;
    }

    setIsLoadingMore(true);
    const nextPage = currentPage + 1;
    const data = {
      page_size: PAGE_SIZE,
      page: nextPage,
      search: debouncedSearchText,
    };

    dispatch(
      fetchMoreMarketplaceData({
        data,
        callback: () => {
          setCurrentPage(nextPage);
          setIsLoadingMore(false);
        },
      }),
    );
  }, [
    isLoadingMore,
    toolsList.length,
    toolsListTotal,
    currentPage,
    debouncedSearchText,
    dispatch,
  ]);

  const isToolInstalled = useCallback(
    id => {
      return installedTools.includes(id);
    },
    [installedTools],
  );

  const addSelectedPluginToState = useCallback(
    tool => {
      const {id} = tool;
      navigation.navigate(routes.PLUGIN, {
        tool_id: id,
      });
    },
    [navigation],
  );

  const toggleIsComing = useCallback(() => {
    setIsComing(prevIsComing => !prevIsComing);
  }, []);

  useEffect(() => {
    const fetchStorage = async () => {
      const apteraBottomToolTip = await getDataStorage('apteraBottom');
      const apteraParametersToolTip = await getDataStorage('apteraParameters');
      // const all = await getAllDataStorage();
      // console.log(all);
      if (apteraBottomToolTip && !apteraParametersToolTip) {
        setShowPopover({first: false, second: true});
      } else if (!apteraBottomToolTip) {
        setShowPopover({first: true, second: false});
      }
    };
    fetchStorage();
  }, []);

  const handleInfoPress = useCallback(() => {
    setShowPopover(prevState => ({
      first: !prevState.first,
      second: false,
    }));
  }, []);

  const setToolTip = useCallback(() => {
    if (!showPopover.second) {
      setterToolTip(showPopover, 'apteraBottom', true, res => {
        setShowPopover(res);
      });
    } else {
      setterToolTip(showPopover, 'apteraParameters', false, res => {
        setShowPopover(res);
      });
    }
  }, [showPopover]);

  const renderItem = useCallback(
    ({item: tool}) => (
      <TouchableOpacity
        key={tool.id}
        style={styles.button}
        disabled={showPopover.first || showPopover.second}
        onPress={() => addSelectedPluginToState(tool)}>
        <ToolCard
          item={tool}
          isInstalled={isToolInstalled(tool)}
          status={'active'}
        />
      </TouchableOpacity>
    ),
    [
      addSelectedPluginToState,
      isToolInstalled,
      showPopover.first,
      showPopover.second,
    ],
  );

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <DimContainer showPopover={showPopover}>
            <TouchableOpacity
              style={{alignSelf: 'flex-end', paddingRight: 20 * scale}}
              onPress={handleInfoPress}>
              <InfoSVG />
            </TouchableOpacity>
            <View style={styles.searchContainer}>
              <TextField
                placeholder="Search"
                placeholderTextColor={colors.gray}
                onChangeText={setSearchText} // Обновляем текст поиска
                containerStyle={styles.searchBar}
                value={searchText} // Отображаем текущее значение поиска
                style={styles.searchInput}
              />
              <TouchableOpacity
                disabled={showPopover.first || showPopover.second}
                onPress={toggleIsComing}>
                <FilterIcon />
              </TouchableOpacity>
            </View>
          </DimContainer>

          <View style={styles.content}>
            <DimContainer showPopover={showPopover}>
              <Text style={styles.categoryText}>Popular</Text>
              <FlatList
                data={toolsList}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                onEndReached={loadMoreData}
                onEndReachedThreshold={0.5}
                initialNumToRender={10} // Оптимизация рендеринга
                windowSize={5} // Количество экранов для предзагрузки
                ListFooterComponent={
                  isLoadingMore ? (
                    <View style={styles.loadingFooter}>
                      <Image
                        source={images.overlayLoading}
                        style={styles.loadingImg}
                      />
                    </View>
                  ) : null
                }
              />
            </DimContainer>

            {showPopover.second && (
              <View style={styles.popoverStyle}>
                <ToolTip
                  setShowPopover={setShowSecondPopover}
                  showPopover={showSecondPopover}
                  popupOverText={
                    <>
                      Click the listing to view information in detail or to add
                      to your{' '}
                      <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                        Added
                      </Text>{' '}
                      listings
                    </>
                  }
                  left={false}
                  upLeft={true}
                  margin={0}
                  onToolTipPress={setToolTip}
                />
              </View>
            )}
          </View>

          {showPopover.first && (
            <View style={styles.popoverStyleFirst}>
              <ToolTip
                setShowPopover={setShowPopover}
                showPopover={showPopover}
                popupOverText={
                  <>
                    <Text style={{fontWeight: '500', fontStyle: 'italic'}}>
                      Network
                    </Text>{' '}
                    displays online environments where your Clones can complete
                    automated tasks to save time or earn money
                  </>
                }
                left={false}
                onToolTipPress={setToolTip}
              />
            </View>
          )}
        </>
      )}
      <ComingModal isVisible={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default NetworkHomeScreen;

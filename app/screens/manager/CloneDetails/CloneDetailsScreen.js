import React, {useEffect, useLayoutEffect, useState} from 'react';
import {Dimensions, Image, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import Button from '../../../components/general/Button';
import {scale} from '../../../config/CommonStyles';
import colors from '../../../config/colors';
import {ShareIcon} from '../../../assets/icons/shareIcon';
import routes from '../../../navigation/routes';
import styles from './styles';
import {removeClone} from '../../../lib/slice/clonesSlice';
import images from '../../../config/images';

export const CloneDetailsScreen = props => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const {id} = props?.route?.params || {};

  const clone = useSelector(state =>
    state.clones.aIClones.find(c => c.id === id),
  );

  useLayoutEffect(() => {
    if (clone) {
      setLoading(false);
    }
  }, [clone]);

  const {width} = Dimensions.get('screen');

  if (loading || !clone) {
    return <LoadingOverlay />;
  }

  return (
    <Container>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginBottom: 40 * scale,
          width: width - 40 * scale,
        }}>
        <BackButton props={navigation} />
        <TouchableOpacity
          style={{alignSelf: 'center', top: 38 * scale}}
          onPress={() =>
            navigation.navigate(routes.EDITCLONE, {
              ...clone,
            })
          }>
          <Text style={{color: colors.gray97}}>Edit</Text>
        </TouchableOpacity>
      </View>

      <Content style={styles.content}>
        <View style={styles.cloneInfoContainer}>
          <View>
            <Image
              source={
                typeof clone.image === 'string'
                  ? {uri: clone.image}
                  : clone.image
              }
              style={styles.cloneImage}
            />
            <View
              style={{
                ...styles.developerContainer,
                justifyContent: 'space-between',
              }}>
              {/* Отображаем имя клона */}
              <Text style={styles.cloneTitle}>{clone.name}</Text>
              <TouchableOpacity style={{marginRight: 20}}>
                <View
                  style={{
                    borderRadius: 23,
                    borderColor: colors.gray6B,
                    borderWidth: 1,
                    width: 46,
                    height: 46,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <ShareIcon />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{marginBottom: 40}} />
            <View
              style={{
                width: '95%',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Button
                title={'Dialog'}
                color={'black'}
                commonStyles={{
                  width: 'auto',
                  minWidth: 140 * scale,
                  borderWidth: 1,
                  borderColor: colors.gray,
                  height: 54 * scale,
                }}
                textStyles={{color: colors.white}}
                onPress={() =>
                  navigation.navigate(routes.CHAT_HISTORY, {
                    ...clone,
                  })
                }
              />
              <Button
                title={'Delete'}
                color={'redFF'}
                commonStyles={{
                  width: 'auto',
                  minWidth: 140 * scale,
                  borderWidth: 1,
                  borderColor: colors.gray,
                  height: 54 * scale,
                }}
                textStyles={{color: colors.white}}
                onPress={() => {
                  dispatch(removeClone(id)); // Удаление клона
                  navigation.goBack(); // Возвращаемся на предыдущий экран
                }}
              />
            </View>
            <View style={{marginTop: 20 * scale}}>
              <Text style={{fontSize: 10 * scale, color: colors.gray97}}>
                {
                  'Advanced features for Aphid Clones are managed on Web only at control.aphid.com.'
                }
              </Text>
            </View>
            <View style={{marginTop: 20 * scale, marginBottom: 35 * scale}}>
              <Text
                style={{
                  fontSize: 16 * scale,
                  fontWeight: '700',
                  color: colors.white,
                  marginBottom: 10 * scale,
                }}>
                Description
              </Text>
              {/* Отображаем описание клона */}
              <Text style={{fontSize: 12 * scale, color: colors.white}}>
                {clone.description}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <View style={{marginRight: 38 * scale}}>
                <Text
                  style={{
                    color: colors.white,
                    fontSize: 14 * scale,
                    fontWeight: '700',
                    marginBottom: 10 * scale,
                  }}>
                  Model
                </Text>
                <Text style={{color: colors.white, fontSize: 14 * scale}}>
                  Llama 3.4
                </Text>
              </View>
              <View>
                <TouchableOpacity>
                  <Text
                    style={{
                      color: colors.blueButton,
                      fontSize: 14 * scale,
                    }}>
                    Change
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{marginTop: 20 * scale, marginBottom: 35 * scale}}>
              <Text
                style={{
                  fontSize: 16 * scale,
                  fontWeight: '700',
                  color: colors.white,
                  marginBottom: 10 * scale,
                }}>
                Network Environments
              </Text>
              {/* Отображаем среду выполнения */}
              <Text style={{fontSize: 12 * scale, color: colors.white}}>
                {clone.environment}
              </Text>
            </View>
          </View>
        </View>
      </Content>
    </Container>
  );
};

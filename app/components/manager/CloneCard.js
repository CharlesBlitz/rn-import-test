import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import GradientBox from '../general/GradientBox';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
import images from '../../config/images';
import routes from '../../navigation/routes';
import {useNavigation} from '@react-navigation/core';

export const CloneCard = ({id, image, description, name, isEven}) => {
  const navigation = useNavigation();

  const onTap = () => {
    navigation.navigate(routes.CLONEDETAILS, {
      id,
    });
  };

  return (
    <TouchableOpacity
      onPress={onTap}
      style={styles.card}
      key={Math.random().toString()}>
      <View
        style={{
          height: '80%',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}>
        <ImageBackground
          source={images.cloneCardBgImage}
          resizeMode="contain"
          style={{width: '100%', height: '100%', zIndex: 1}}>
          <Image
            source={typeof image === 'string' ? {uri: image} : image}
            style={styles.cloneImage}
          />
        </ImageBackground>
        {/* Применяем стили в зависимости от значения isEven */}
        <Image
          style={[
            styles.wireImage,
            isEven ? styles.leftWireImage : styles.rightWireImage,
          ]}
          source={images.wireImage}
        />
      </View>
      <View style={{alignItems: 'center', height: '20%'}}>
        <Text numberOfLines={1} style={styles.activeCardTitle}>
          {name}
        </Text>
        <View style={styles.bottomContainer}>
          <Text
            numberOfLines={1}
            style={[styles.cardDescription, styles.activeCardDescription]}>
            {description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    // width: 185 * scale,
    width: '50%',
    height: 240 * scale,
    padding: 14 * scale,
    // zIndex: 1,
  },
  cardTitle: {
    fontWeight: '500',
    fontSize: 13 * scale,
    marginTop: 10 * scale,
    marginBottom: 5 * scale,
  },
  activeCardTitle: {
    color: colors.green,
    marginBottom: 10 * scale,
  },
  cardDescription: {
    fontWeight: '400',
    fontSize: 12 * scale,
  },
  activeCardDescription: {
    color: colors.white,
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  cloneImage: {
    width: 61 * scale,
    height: 60 * scale,
    alignSelf: 'center',
    marginTop: 55 * scale,
  },
  wireImage: {
    position: 'absolute',
    width: 70 * scale,
    top: '70%', // Центрирование по вертикали
    transform: [{translateY: -35 * scale}], // Чтобы изображение было точно по центру
  },
  leftWireImage: {
    left: '-17%', // Изображение по левому краю
  },
  rightWireImage: {
    right: '-17%', // Изображение по правому краю
  },
});

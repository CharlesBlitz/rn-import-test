import React, {memo} from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import GradientBox from '../general/GradientBox';
import colors from './../../config/colors';
import images from '../../config/images';
import {scale} from '../../config/CommonStyles';
import {InstalledIcon} from '../../assets/icons/installedIcon';
import AphidGradientIco from '../../assets/icons/AphidGradientIco';
import {removeProtocolAndWWW} from '../../utils/uiHelpers';

const ToolCard = ({item, isInstalled, status}) => {
  return (
    <GradientBox style={styles.card} key={Math.random().toString()}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Image
          source={item.image_url ? {uri: item.image_url} : images.noImage}
          style={styles.cloneImage}
        />
        {isInstalled && <InstalledIcon />}
      </View>
      <Text
        numberOfLines={1}
        style={[
          styles.cardTitle,
          status === 'active'
            ? styles.activeCardTitle
            : styles.inActiveCardTitle,
        ]}>
        {item.title}
      </Text>
      <View style={styles.bottomContainer}>
        <Text
          numberOfLines={5}
          style={[
            styles.cardDescription,
            status === 'active'
              ? styles.activeCardDescription
              : styles.inActiveCardDescription,
          ]}>
          {item.description}
        </Text>
      </View>
      <View
        style={{
          ...styles.bottomContainer,
          marginTop: 35 * scale,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text
          style={{fontSize: 9 * scale, color: colors.darkgrey, width: '75%'}}
          numberOfLines={1}
          ellipsizeMode={'tail'}>
          Host: {removeProtocolAndWWW(item.link)}
        </Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <AphidGradientIco />
          <Image source={images.verifiedLogo} style={styles.checkImage} />
        </View>
      </View>
    </GradientBox>
  );
};

// Оборачиваем компонент в React.memo для оптимизации рендеринга
export default memo(ToolCard);

const styles = StyleSheet.create({
  card: {
    width: 157 * scale,
    height: 250 * scale,
    padding: 17 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  cardTitle: {
    fontWeight: '500',
    fontSize: 12 * scale,
    marginTop: 10 * scale,
    marginBottom: 5 * scale,
  },
  activeCardTitle: {
    color: colors.green,
  },
  inActiveCardTitle: {
    color: colors.gray6B,
  },
  cardDescription: {
    fontWeight: '400',
    fontSize: 12 * scale,
    width: '80%',
  },
  activeCardDescription: {
    color: colors.white,
  },
  inActiveCardDescription: {
    color: colors.gray6B,
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  cloneImage: {
    width: 76 * scale,
    height: 75 * scale,
  },
  companyLogo: {
    position: 'absolute',
    top: 5,
    right: -10 * scale,
    width: 19 * scale,
    height: 18 * scale,
  },
  checkImage: {
    alignSelf: 'center',
    height: 11 * scale,
    width: 11 * scale,
    top: scale,
  },
});

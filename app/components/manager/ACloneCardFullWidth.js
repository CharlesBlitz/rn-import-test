import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import GradientBox from '../general/GradientBox';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const ACloneCardFullWidth = props => {
  return (
    <GradientBox style={styles.card} key={Math.random()}>
      <View style={styles.contentContainer}>
        <View style={{width: '70%'}}>
          <Image source={props.cloneImage} style={styles.cloneImage} />
          <View style={{width: '100%'}}>
            <Text
              numberOfLines={1}
              style={[
                styles.cardTitle,
                props.status === 'active'
                  ? styles.activeCardTitle
                  : styles.inActiveCardTitle,
              ]}>
              {props.nameOfClone}
            </Text>
          </View>
          <View style={styles.bottomContainer}>
            {/*<Text*/}
            {/*  numberOfLines={1}*/}
            {/*  style={[*/}
            {/*    styles.cardDescription,*/}
            {/*    props.status === 'active'*/}
            {/*      ? styles.activeCardDescription*/}
            {/*      : styles.inActiveCardDescription,*/}
            {/*  ]}>*/}
            {/*  {props.cloneDescription}*/}
            {/*</Text>*/}
          </View>
        </View>
        <View>
          <TouchableOpacity style={styles.useButton} onPress={props.onPress}>
            <Text style={styles.useButtonText}>Use</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GradientBox>
  );
};

export default ACloneCardFullWidth;

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 93 * scale,
    justifyContent: 'center',
    padding: 14 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontWeight: '500',
    fontSize: 13 * scale,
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
  },
  cloneImage: {
    width: 31 * scale,
    height: 24 * scale,
  },
  useButton: {
    // backgroundColor: colors.green,
    paddingVertical: 5 * scale,
    paddingHorizontal: 10 * scale,
    borderRadius: 20 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white,
    width: 80 * scale,
    height: 40 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  useButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 12 * scale,
  },
});

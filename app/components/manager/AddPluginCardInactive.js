import React, {useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import GradientBorderBox from '../general/GradientBorderBox';
import ComingModal from '../../components/general/ComingModal';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

const AddPluginCardInactive = props => {
  const [isComing, setIsComing] = useState(false);
  const navigation = useNavigation();
  const [plugin, setPlugin] = useState(false);

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const gotoPage = route => {
    navigation.navigate(route);
  };

  return (
    <GradientBorderBox style={styles.card} containerStyle={styles.cardBox}>
      <View style={styles.cardContainer}>
        <View style={styles.cardLeftContainer}>
          <Image source={props.cardImage} style={styles.cardImage} />
          <Text style={styles.cardTitle}>{props.cardTitle}</Text>
          {!props.isPro && props.subImage && (
            <Image source={props.subImage} style={styles.subImage} />
          )}
        </View>
        {/* {props.isPro ? (
          <>
            <UpgradeToTextIco />
            <TouchableOpacity onPress={toggleIsComing}>
              <ProIco />
            </TouchableOpacity>
          </>
        ) : props?.dropDown == undefined ? (
          // <TouchableOpacity style={styles.addBtn}
          //     onPress={() => navigation.navigate(routes.APTERA)}>
          //     <Feather name="plus" size={30} color="white" />
          // </TouchableOpacity>
          <ManagerToggleButton
            props={{
            toggle: true,
            toggleState: plugin,
            action: () => navigation.navigate(routes.APTERA)
          }}
        />
        ) : (
          <Image source={props?.dropDown} style={styles.cardImageDown} />
        )} */}
      </View>
      {props.isPro && (
        <Text style={styles.planText}>
          You have reached your plugin limit for your current plan. Please
          upgrade your plan to add more plugins.
        </Text>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </GradientBorderBox>
  );
};

export default AddPluginCardInactive;

const styles = StyleSheet.create({
  cardBox: {
    marginBottom: 14 * scale,
    marginTop: -85,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.gray1A,
    paddingHorizontal: 15 * scale,
    paddingVertical: 20 * scale,
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 10 * scale,
  },
  cardContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardImageDown: {
    width: 35 * scale,
    height: 35 * scale,
    left: -15,
    resizeMode: 'contain',
  },
  cardImage: {
    width: 43 * scale,
    height: 43 * scale,
    resizeMode: 'contain',
  },
  subImage: {
    width: 40 * scale,
    height: 40 * scale,
    resizeMode: 'contain',
  },
  cardTitle: {
    fontWeight: '400',
    fontSize: 14 * scale,
    color: 'white',
    marginLeft: 12 * scale,
    marginRight: 25 * scale,
  },
  cardLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addBtn: {
    borderWidth: 1 * scale,
    borderColor: colors.white12,
    borderRadius: 5 * scale,
    width: 47 * scale,
    height: 51 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planText: {
    fontWeight: '400',
    fontSize: 10 * scale,
    lineHeight: 15,
    color: colors.redFF,
    marginTop: 10 * scale,
  },
});

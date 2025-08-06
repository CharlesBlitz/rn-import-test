import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import SwitchToggle from 'react-native-switch-toggle';
import Ionicons from 'react-native-vector-icons/Ionicons';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

export default function ManagerToggleButton(props) {
  const text = props.props.text;
  let action = props.props.action;
  let inactive = false;
  if (props.props.inactive) {
    inactive = true;
    action = doNothing;
  }
  let toggle = props.props.toggle;
  let toggleState = props.props.toggleState;

  return (
    <TouchableOpacity activeOpacity={0.5} onPress={action}>
      <View style={styles.viewBody}>
        <Text style={[styles.txtBody, inactive ? styles.inactive : '']}>
          {text}
        </Text>
        <ToggleRet
          props={{
            toggle: toggle,
            inactive: inactive,
            toggleState: toggleState,
            action: action,
          }}
        />
      </View>
    </TouchableOpacity>
  );
}

function doNothing() {}

function ToggleRet(props) {
  let toggleState = props.props.toggleState;
  let toggle = props.props.toggle;
  let action = props.props.action;

  if (toggle) {
    return (
      <SwitchToggle
        containerStyle={styles.containerStyle}
        circleStyle={styles.circleStyle}
        switchOn={toggleState}
        onPress={action}
        backgroundColorOff={colors.tabIconDefault}
        backgroundColorOn={colors.green}
        circleColorOff={'white'}
        circleColorOn={'white'}
        duration={180}
      />
    );
  } else {
    return <Ionicons name="chevron-forward" size={25} color="white" />;
  }
}

const styles = StyleSheet.create({
  txtBody: {
    fontSize: 17 * scale,
    color: 'white',
    fontWeight: '400',
  },
  containerStyle: {
    width: 51 * scale,
    height: 30 * scale,
    borderRadius: 18 * scale,
    backgroundColor: colors.tabIconDefault,
    padding: 5 * scale,
    transform: [{scale: 0.7}],
  },
  viewBody: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    // width: '10%',
    marginTop: '6.5%',
    paddingBottom: '6.5%',
  },
  circleStyle: {
    width: 24 * scale,
    height: 24 * scale,
    borderRadius: 13 * scale,
    backgroundColor: 'white',
    opacity: 1,
  },
  backbtn: {
    width: 9,
    height: 18,
    opacity: 0.7,
  },
});

import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';

function WithdrawButton({ title, onPress, color = 'gray97',loading = false , commonStyles ,textStyles }) {
  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        style={[styles.button, commonStyles, {backgroundColor: colors[color]}]}
        onPress={onPress}>
        {loading ?
        <ActivityIndicator
        size={30}
        color="#000"
        ></ActivityIndicator> :
        <Text style={[styles.text,textStyles]}>{title}</Text>
        }
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    top: '90%',
  },
  button: {
    backgroundColor: colors.gray97,
    borderRadius: 5,
    alignItems: 'center',
    padding: 14,
    marginVertical: 10,
    width: '90%',
  },
  text: {
    color: colors.gray,
    fontSize: 18 * scale,
    fontWeight: '500',
  },
});

export default WithdrawButton;

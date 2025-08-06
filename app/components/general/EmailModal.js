import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Modal from 'react-native-modal';

import {scale} from '../../config/CommonStyles';
import colors from '../../config/colors';

const EmailModal = ({isVisable, close}) => {
  return (
    <Modal isVisible={isVisable} backdropOpacity={0.5} animationIn="fadeIn">
      <View style={styles.modalContainer}>
        <Text style={styles.checkText}>Check your email!</Text>
        <TouchableOpacity onPress={close} style={styles.closeBtn}>
          <Text style={styles.closeBtnText}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default EmailModal;

const styles = StyleSheet.create({
  modalContainer: {
    position: 'relative',
    backgroundColor: colors.gray1A,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10 * scale,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    marginHorizontal: 40 * scale,
  },
  checkText: {
    fontSize: 18 * scale,
    color: 'white',
    fontWeight: '600',
    paddingVertical: 20 * scale,
  },
  closeBtn: {
    borderTopWidth: 0.5,
    borderTopColor: colors.gray6B,
    width: '100%',
    paddingVertical: 15 * scale,
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 18 * scale,
    fontWeight: '600',
    color: colors.blue,
  },
});

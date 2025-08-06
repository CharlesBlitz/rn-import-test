import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles';
// import colors from '../../../config/colors';
// import {scale} from '../../../config/CommonStyles';

export const RequestOperatorButtons = ({
  options,
  onPayPress,
  onCancelPress,
}) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const handlePress = index => {
    setSelectedOption(index);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Select one of the following:</Text>

      <View style={styles.optionContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.option,
              selectedOption === index && styles.selectedOption,
            ]}
            onPress={() => handlePress(index)}>
            {option}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={onCancelPress}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.payButton} onPress={onPayPress}>
          <Text style={styles.cancelButtonText}>Pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20 * scale,
    // backgroundColor: colors.black0A, // Assuming this is a semi-transparent black color
    borderRadius: 10 * scale,
    width: '90%',
    alignSelf: 'center',
  },
  headerText: {
    color: colors.gray97,
    fontSize: 11 * scale,
    marginBottom: 20 * scale,
    textAlign: 'center',
  },
  optionContainer: {
    marginBottom: 30 * scale,

  },
  option: {
    backgroundColor: colors.black,
    padding: 15 * scale,
    borderRadius: 10 * scale,
    marginBottom: 10 * scale,
    borderWidth: 1,
    borderColor: colors.gray97,
  },
  selectedOption: {
    borderColor: colors.green,
  },

  buttonContainer: {
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  cancelButton: {
    backgroundColor: colors.gray,
    padding: 15 * scale,
    borderRadius: 22 * scale,
    width: 100 * scale,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: colors.black,
    fontSize: 16 * scale,
  },
  payButton: {
    backgroundColor: colors.green,
    padding: 15 * scale,
    borderRadius: 22 * scale,
    width: 100 * scale,
    alignItems: 'center',
  },
  payButtonText: {
    color: colors.white,
    fontSize: 16 * scale,
  },
});

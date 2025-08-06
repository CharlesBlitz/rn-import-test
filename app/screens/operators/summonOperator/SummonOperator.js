import {useNavigation} from '@react-navigation/core';
import React, {useState} from 'react';
import images from '../../../config/images';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {ImageBackground, View, Text, TouchableOpacity} from 'react-native';
import styles from './styles';
import BackButton from '../../../components/general/BackButton';
import ContainerTransparent from '../../../components/general/ContainerTransparent';
import colors from '../../../config/colors';
import TextField from '../../../components/general/TextField';
import {scale} from '../../../config/CommonStyles';
import routes from '../../../navigation/routes';

export const SummonOperator = () => {
  // const navigation = useNavigation();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState('');
  return (
    <ImageBackground
      source={images.summon_operator}
      style={{
        width: '100%',
        height: '100%',
      }}>
      <ContainerTransparent alpha={0.95}>
        {loading ? (
          <LoadingOverlay />
        ) : (
          <>
            <View style={styles.bgImageWrapper}>
              <BackButton props={navigation} transparentBG={true} />
            </View>
            <View style={{...styles.contentContainer, marginTop: '10%'}}>
              <View style={{width: '90%', flex: 1, alignItems: 'center'}}>
                <View
                  style={{
                    width: '100%',
                    marginBottom: 17 * scale,
                  }}>
                  <TextField
                    placeholder="Search"
                    placeholderTextColor={colors.gray}
                    onChangeText={setValue}
                    value={value}
                    style={{
                      height: 40 * scale,
                      width: '80%',
                      paddingLeft: 20 * scale,
                    }}
                  />
                </View>
                <Text style={{color: colors.gray97}}>
                  {
                    'Enter your request and a Certified Aphid Operator will be routed to assist you momentarily. i.e. “I need a logo designed for my company”, “How do I create a chatbot with Aphid?”'
                  }
                </Text>
                <View style={{marginTop: '20%'}}>
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                      navigation.navigate(routes.OPERATORS_HELP);
                    }}>
                    <Text style={styles.addButtonText}>Request Operator</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={{alignItems: 'center', marginBottom: '10%'}}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 20 * scale,
                  }}>
                  <Text style={styles.textStyle}>
                    {'Estimated Wait Time: '}
                  </Text>
                  <Text style={{...styles.textStyle, color: colors.green}}>
                    {'00:00:12'}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 20 * scale,
                  }}>
                  <Text style={{...styles.textStyle, color: colors.green}}>
                    {'3405 '}
                  </Text>
                  <Text style={styles.textStyle}>{'Operators available'}</Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 20 * scale,
                  }}>
                  <TouchableOpacity>
                    <Text style={styles.buttonStyle}>View Chat History</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </>
        )}
      </ContainerTransparent>
    </ImageBackground>
  );
};

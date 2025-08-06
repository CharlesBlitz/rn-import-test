import LoadingOverlay from '../../../components/LoadingOverlay';
import {ImageBackground, Text, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import BackButton from '../../../components/general/BackButton';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import colors from '../../../config/colors';
import images from '../../../config/images';
import {scale} from '../../../config/CommonStyles';
import routes from '../../../navigation/routes';
import ContainerTransparent from '../../../components/general/ContainerTransparent';

// const {height, width} = Dimensions.get('screen');

export const OperatorsHome = () => {
  // const navigation = useNavigation();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  return (
    <ImageBackground
      source={images.operators_home}
      style={{
        width: '100%',
        height: '100%',
      }}>
      <ContainerTransparent>
        {loading ? (
          <LoadingOverlay />
        ) : (
          <>
            {/*<View style={styles.bgImageWrapper}>*/}
            {/*  <BackButton props={navigation} transparentBG={true} />*/}
            {/*</View>*/}
            <View style={styles.contentContainer}>
              <View style={{alignItems: 'center'}}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingTop: '20%',
                    marginBottom: '15%',
                  }}>
                  <Text style={styles.mainTitle}>Operators</Text>
                  <View
                    style={{
                      backgroundColor: colors.white12,
                      padding: 5,
                      borderRadius: 10 * scale,
                    }}>
                    <Text style={{fontSize: 10 * scale, color: colors.white}}>
                      Alpha
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    color: colors.white,
                    fontSize: 16,
                    paddingHorizontal: 26 * scale,
                    textAlign: 'center',
                    marginBottom: '15%',
                  }}>
                  {
                    'An Operator is a human agent available to assist you for information resources across the internet. Submit a request and a certified agent will be routed to assist you via chat.'
                  }
                </Text>
                {/*<View style={{marginBottom: 50 * scale}}>*/}
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => {
                    navigation.navigate(routes.SUMMON_OPERATOR);
                  }}>
                  <Text style={styles.addButtonText}>Submit a request</Text>
                </TouchableOpacity>
              </View>
              <View style={{alignItems: 'center', marginBottom: 30 * scale}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={styles.textStyle}>
                    {'Estimated Wait Time: '}
                  </Text>
                  <Text style={{...styles.textStyle, color: colors.green}}>
                    {'00:00:12'}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={styles.textStyle}>
                    {'Operators Available: '}
                  </Text>
                  <Text style={{...styles.textStyle, color: colors.green}}>
                    {'369'}
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}
      </ContainerTransparent>
    </ImageBackground>
  );
};

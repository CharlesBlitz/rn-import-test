import {useNavigation} from '@react-navigation/core';
import React, {useState} from 'react';
import images from '../../../config/images';
import LoadingOverlay from '../../../components/LoadingOverlay';
import {
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import styles from './styles';
import BackButton from '../../../components/general/BackButton';
import ContainerTransparent from '../../../components/general/ContainerTransparent';
import {RequestOperatorButtons} from '../../../components/operators/RequestOperatorButtons';
import {scale} from '../../../config/CommonStyles';
import routes from '../../../navigation/routes';

export const OperatorsHelp = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const options = [
    <View key="1" style={styles.optionContent}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text
          style={{...styles.optionText, marginRight: 40, fontSize: 16 * scale}}>
          Included
        </Text>
        <TouchableOpacity style={styles.proButton}>
          <Text style={styles.proButtonText}>PRO+</Text>
        </TouchableOpacity>
      </View>
    </View>,
    <View key="2" style={styles.optionContent}>
      <Text style={styles.optionText}>
        Get Human Agent ($9.99) {'\n'}(Instant 30 Minute Max Text Chat Support)*
      </Text>
    </View>,
    <View key="3" style={styles.optionContent}>
      <Text style={{...styles.optionText, fontSize: 16 * scale}}>
        Get Human Agent ($5.00 base) {'\n'}(Charged $0.15 per minute)*
      </Text>
    </View>,
  ];

  return (
    <ImageBackground
      source={images.operators_help}
      style={{
        width: '100%',
        height: '100%',
      }}>
      <ContainerTransparent alpha={0.3}>
        {loading ? (
          <LoadingOverlay />
        ) : (
          <ScrollView>
            <View style={styles.bgImageWrapper}>
              <BackButton props={navigation} transparentBG={true} />
            </View>
            <View style={{...styles.contentContainer, marginTop: '10%'}}>
              <Text style={styles.mainTitle}>Request operator</Text>
            </View>
            <View>
              <RequestOperatorButtons
                options={options}
                onPayPress={() =>
                  navigation.navigate(routes.WAITING_CONNECTION)
                }
                onCancelPress={() => navigation.pop()}
              />
            </View>
            <View style={{alignSelf: 'center', marginTop: 20 * scale}}>
              <Text style={styles.hintStyle}>
                {
                  '*Human agents are compensated for their dedicated time as independent Operators to assist customers'
                }
              </Text>
            </View>
          </ScrollView>
        )}
      </ContainerTransparent>
    </ImageBackground>
  );
};

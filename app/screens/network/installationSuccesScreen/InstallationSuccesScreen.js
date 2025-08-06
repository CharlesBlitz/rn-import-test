import React, {useState, useEffect} from 'react';
import Container from '../../../components/general/Container';
import LoadingOverlay from '../../../components/LoadingOverlay';
import BackButton from '../../../components/general/BackButton';
import Content from '../../../components/general/Content';
import styles from '../PluginScreen/styles';
import {Image, Text, View} from 'react-native';
import images from '../../../config/images';
import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';
import {useNavigation} from '@react-navigation/core';
import Button from '../../../components/general/Button';
import routes from '../../../navigation/routes';

export const InstallationSuccessScreen = props => {
  const {cloneImage, selectedNameOfClone, tool_id} = props?.route?.params || {};

  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />
          <Content style={styles.content}>
            <View style={contentContainer}>
              <View style={{marginBottom: 20 * scale}}>
                <Image source={cloneImage} style={styles.cloneImage} />
              </View>
              <View style={titleContainer}>
                <Text style={styles.cloneTitle}>{selectedNameOfClone}</Text>
              </View>
              <View style={{flexDirection: 'row', marginTop: 20 * scale}}>
                <Text style={textContainer}>Successfully installed </Text>
                <Image
                  source={images.tickIco}
                  style={{width: 20 * scale, height: 20 * scale}}
                />
              </View>

              <View style={{marginTop: 40 * scale, marginBottom: 20 * scale}}>
                <Button
                  title="Open in Clones"
                  onPress={() => {
                    navigation.navigate(routes.MANAGER);
                  }}
                  color={'white'}
                  commonStyles={{width: 'auto', minWidth: 100 * scale}}
                />
              </View>
              <View style={{width: '90%', marginTop: 20 * scale}}>
                <Text style={textStyle}>
                  Clones displays the tools you have installed from the Network
                </Text>
              </View>
            </View>
          </Content>
        </>
      )}
    </Container>
  );
};

const contentContainer = {
  alignSelf: 'center',
  marginTop: 40 * scale,
  alignItems: 'center',
};

const titleContainer = {
  flexDirection: 'row',
  marginBottom: 20 * scale,
  marginTop: 10 * scale,
};

const textContainer = {
  color: colors.green,
  fontWeight: '500',
  fontSize: 16 * scale,
};

const textStyle = {
  color: colors.gray,
  textAlign: 'center',
  fontSize: 14 * scale,
};

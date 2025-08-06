import {useNavigation} from '@react-navigation/core';
import React, {useState} from 'react';
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import images from '../../../config/images';
import ContainerTransparent from '../../../components/general/ContainerTransparent';
import LoadingOverlay from '../../../components/LoadingOverlay';
import styles from './styles';
import colors from '../../../config/colors';
import auth from '@react-native-firebase/auth';
import {LoadingDots} from '../../../components/operators/LoadingDots';

export const WaitingConnectionScreen = ({}) => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState('');
  const user = auth().currentUser;
  return (
    <ImageBackground
      // source={images.summon_operator}
      style={{
        width: '100%',
        height: '100%',
      }}>
      <ContainerTransparent alpha={1}>
        {loading ? (
          <LoadingOverlay />
        ) : (
          <>
            <View style={{...styles.contentContainer, marginTop: '10%'}}>
              <TouchableOpacity style={styles.editButton}>
                <Text style={{color: colors.gray97}}>Edit</Text>
              </TouchableOpacity>
              <View style={styles.requestContainer}>
                <Text style={styles.requestText}>
                  {'I Need an AI tool to create my logo'}
                </Text>
              </View>
              <View
                style={{alignSelf: 'center', width: '90%', marginBottom: 90}}>
                <Text style={styles.subtitle}>
                  You are being connected with a Certified Aphid Operator
                </Text>
              </View>
              <View style={styles.userContainer}>
                <View style={{alignItems: 'center', alignSelf: 'flex-start'}}>
                  {user?.photoURL ? (
                    <Image
                      source={{
                        uri: user?.photoURL && user.photoURL,
                      }}
                      style={styles.defaultImageStyle}
                      resizeMode="cover"
                    />
                  ) : (
                    <Image
                      source={images.profileImage}
                      style={styles.defaultImageStyle}
                      resizeMode="cover"
                    />
                  )}
                  <Text style={{color: colors.white, marginTop: 10}}>You</Text>
                </View>
                <LoadingDots isSoundPlaying={true} />
                <View style={{alignItems: 'center', alignSelf: 'flex-start'}}>
                  <Image
                    source={images.profileImage}
                    style={styles.defaultImageStyle}
                    resizeMode="cover"
                  />
                  <Text style={{color: colors.white, marginTop: 10}}>
                    Operator
                  </Text>
                </View>
              </View>
              <View style={{marginBottom: 20}}>
                <View style={styles.statusContainer}>
                  <Text style={styles.statusText}>Status:</Text>
                  <Text style={{...styles.statusText, color: colors.yellow}}>
                    Routing
                  </Text>
                </View>
                <View style={styles.statusContainer}>
                  <Text style={{...styles.statusText, color: colors.green}}>
                    3,405
                  </Text>
                  <Text style={styles.statusText}>Operators available</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ContainerTransparent>
    </ImageBackground>
  );
};

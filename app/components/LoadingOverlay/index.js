import React from 'react';
import {Text, View, Image} from 'react-native';
import images from '../../config/images';

import styles from './styles';
import {BlurView} from '@react-native-community/blur';
const LoadingOverlay = () => {
  return (
    <View style={styles.container}>
      {/*<View style={[styles.circ, styles.green]} />*/}
      {/*<View style={[styles.circ, styles.purple]} />*/}
      <BlurView
        style={styles.absolute}
        blurType="dark"
        blurAmount={50}
        blurRadius={10}
        downsampleFactor={8}
      />
      <BlurView
        style={styles.blurView}
        intensity={90}
        tint="dark"
        blurAmount={32}
      />
      <View style={styles.content}>
        <View style={styles.loadingIcon2}>
          <Image source={images.overlayLoading} style={styles.loadingImg} />
        </View>
      </View>
    </View>
  );
};

export default LoadingOverlay;

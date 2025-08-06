import React from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {ClipPath, Path, G, Defs} from 'react-native-svg';

const ManagerSVG = ({fill, scale}) => {
  return (
    <View style={[StyleSheet.absoluteFill, styles.icons]}>
      <Svg
        width={28 * scale}
        height={35 * scale}
        viewBox="0 0 28 35"
        fill="none">
        <G clipPath="url(#prefix__clip0)" fill={fill}>
          <Path d="M14 27.165a6.144 6.144 0 01-4.245-1.72 6.129 6.129 0 01-1.87-4.177H0V22.6a.733.733 0 00.735.734h2c.286 1.424.843 2.78 1.64 3.995l-1.43 1.393a.744.744 0 000 1.044L5.2 32.019a.74.74 0 001.04 0l1.39-1.393a11.46 11.46 0 004 1.677v1.963a.733.733 0 00.735.734h3.19a.736.736 0 00.735-.734v-1.938a11.473 11.473 0 004-1.642l1.375 1.373a.731.731 0 001.04 0L25 29.807a.738.738 0 000-1.039l-1.36-1.358a11.477 11.477 0 001.685-3.995h1.93a.735.735 0 00.735-.734v-1.413h-7.85a6.128 6.128 0 01-1.88 4.185A6.144 6.144 0 0114 27.165zM24.565 12.983l-4.21-1.498a1 1 0 00-1.12.59c-.665 1.548-2.34 3.994-5.215 3.994s-4.555-2.427-5.22-3.994a1 1 0 00-1.12-.59l-4.21 1.498c-1.97.5-3.435 3.496-3.435 5.388v.74H28v-.74c0-1.892-1.47-4.888-3.435-5.388z" />
          <Path d="M13.865 13.982c2.62 0 4.75-3.525 4.75-5.283v-4.31C18.615.814 16.365 0 13.865 0S9.11.814 9.11 4.39v4.289c0 1.758 2.13 5.303 4.755 5.303z" />
        </G>
        <Defs>
          <ClipPath id="prefix__clip0">
            <Path fill="#fff" d="M0 0h28v35H0z" />
          </ClipPath>
        </Defs>
      </Svg>
    </View>
  );
};
export default ManagerSVG;

const styles = StyleSheet.create({
  icons: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

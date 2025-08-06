import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import {scale} from '../../config/CommonStyles';
const {height, width} = Dimensions.get('screen');

const DashboardSVG = ({fill, scale}) => {
  return (
    <View style={[StyleSheet.absoluteFill, styles.icons]}>
      <Svg
        width={30 * scale}
        height={32 * scale}
        viewBox="0 0 30 32"
        fill={fill}>
        <Path
          d="M11.253.148H1.535C.736.148.088.794.088 1.592v16.93c0 .797.648 1.443 1.447 1.443h9.718c.8 0 1.447-.646 1.447-1.443V1.592c0-.798-.648-1.444-1.447-1.444zM27.164 0h-9.338a1.999 1.999 0 00-2.002 1.996v10.83c0 1.102.896 1.995 2.002 1.995h9.338a1.999 1.999 0 002.002-1.996V1.996A1.999 1.999 0 0027.164 0zM27.54 18.225h-9.97c-.899 0-1.626.726-1.626 1.621v9.711c0 .896.727 1.622 1.625 1.622h9.971c.898 0 1.626-.726 1.626-1.622v-9.71c0-.896-.728-1.622-1.626-1.622zM11.098 23.263H1.582c-.82 0-1.484.662-1.484 1.48v4.994c0 .817.664 1.48 1.484 1.48h9.516c.82 0 1.484-.663 1.484-1.48v-4.994c0-.818-.664-1.48-1.484-1.48z"
          fill={fill}
        />
      </Svg>
    </View>
  );
};

export default DashboardSVG;

const styles = StyleSheet.create({
  icons: {
    alignItems: 'center',
    justifyContent: 'center',
    left: width > 750 ? 12 * scale : 0,
  },
});

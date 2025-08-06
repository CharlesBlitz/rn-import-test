import React from 'react';
import {View} from 'react-native';

function DimContainer({children, showPopover, style}) {
  return (
    <View
      style={[
        {opacity: showPopover.first || showPopover.second ? 0.3 : 1},
        style,
      ]}>
      {children}
    </View>
  );
}

export default DimContainer;

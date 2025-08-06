import * as React from 'react';
import Svg, {Rect, Path} from 'react-native-svg';

const SvgComponent = props => (
  <Svg
    width={48}
    height={48}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Rect
      x={1}
      y={1}
      width={46}
      height={46}
      rx={23}
      stroke="#CFDBD5"
      strokeOpacity={0.15}
      strokeLinecap="square"
    />
    <Path
      d="m29.238 19.816-1.054-1.054L24 22.945l-4.184-4.183-1.054 1.054L22.945 24l-4.183 4.184 1.054 1.054L24 25.055l4.184 4.183 1.054-1.054L25.055 24l4.183-4.184Z"
      fill="#fff"
    />
  </Svg>
);

export default SvgComponent;

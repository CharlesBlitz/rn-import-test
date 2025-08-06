import * as React from 'react';
import Svg, {Rect, Path} from 'react-native-svg';

export const Tick = ({size = 20, ...props}) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    {...props}>
    <Path
      fill="#00F8BE"
      fillRule="evenodd"
      d="m15.752 8.429-6.39 6.326a.849.849 0 0 1-1.195 0l-2.92-2.89a.83.83 0 0 1 0-1.183.85.85 0 0 1 1.196 0l2.321 2.298 5.793-5.735a.85.85 0 0 1 1.195 0 .83.83 0 0 1 0 1.184ZM10 0C4.478 0 0 4.478 0 10c0 5.523 4.478 10 10 10 5.523 0 10-4.477 10-10 0-5.522-4.477-10-10-10Z"
      clipRule="evenodd"
    />
  </Svg>
);

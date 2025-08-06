import * as React from 'react';
import Svg, {Rect, Path} from 'react-native-svg';
import { scale } from '../../config/CommonStyles';

export const InstalledIcon = ({width = 20 * scale, height = 20 * scale}) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <Path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M15.7521 8.42862L9.36184 14.7548C9.20292 14.9121 8.98822 15 8.76423 15C8.54023 15 8.32468 14.9121 8.16662 14.7548L5.24788 11.8654C4.91737 11.5382 4.91737 11.0093 5.24788 10.6821C5.57838 10.3549 6.11259 10.3549 6.4431 10.6821L8.76423 12.98L14.5569 7.24539C14.8874 6.9182 15.4216 6.9182 15.7521 7.24539C16.0826 7.57258 16.0826 8.10144 15.7521 8.42862ZM10 0C4.4775 0 0 4.4775 0 10C0 15.5225 4.4775 20 10 20C15.5225 20 20 15.5225 20 10C20 4.4775 15.5225 0 10 0Z"
      fill="#00F8BE"
    />
  </Svg>
);

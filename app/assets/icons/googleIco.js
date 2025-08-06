import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, Rect, G, ClipPath, Defs } from 'react-native-svg';

export default class GoogleSVG extends React.Component {
  render() {
    return (
      <View
        style={[
          StyleSheet.absoluteFill,
          { alignItems: 'center', justifyContent: 'center' }
        ]}>
        <Svg
          width="20"
          height="20"
          viewBox="0 0 25 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <G clip-path="url(#clip0)">
            <Path
              d="M24.9999 14.3624C24.9999 13.4559 24.9296 12.5445 24.7797 11.6527H12.7506V16.7879H19.6391C19.3532 18.4441 18.4348 19.9092 17.0899 20.8402V24.1722H21.1995C23.6128 21.8496 24.9999 18.4196 24.9999 14.3624Z"
              fill="#4285F4"
            />
            <Path
              d="M12.7506 27.3913C16.1902 27.3913 19.0908 26.2104 21.2042 24.172L17.0946 20.84C15.9512 21.6534 14.4751 22.114 12.7553 22.114C9.42823 22.114 6.60723 19.7669 5.59505 16.6113H1.35419V20.0462C3.51914 24.5493 7.92869 27.3913 12.7506 27.3913Z"
              fill="#34A853"
            />
            <Path
              d="M5.59034 16.6114C5.05613 14.9552 5.05613 13.1618 5.59034 11.5056V8.07068H1.35417C-0.454644 11.8388 -0.454644 16.2782 1.35417 20.0463L5.59034 16.6114Z"
              fill="#FBBC04"
            />
            <Path
              d="M12.7506 5.99818C14.5688 5.96878 16.3261 6.68418 17.6428 7.99738L21.2839 4.19008C18.9784 1.92627 15.9184 0.681669 12.7506 0.720869C7.9287 0.720869 3.51914 3.56287 1.35419 8.07088L5.59036 11.5058C6.59786 8.34528 9.42354 5.99818 12.7506 5.99818Z"
              fill="#EA4335"
            />
          </G>
          <Defs>
            <ClipPath id="clip0">
              <Rect
                width="25"
                height="26.6707"
                fill="white"
                transform="translate(0 0.720947)"
              />
            </ClipPath>
          </Defs>
        </Svg>
      </View>
    );
  }
}

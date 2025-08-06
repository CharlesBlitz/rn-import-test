import * as React from "react"
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg"

const SvgComponent = (props) => (
  <Svg
    width={148}
    height={48}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M129.214 1H18.209L1 18.768v27.734h145.853V19.201L129.214 1Zm-5.163 30.77H23.802a8.69 8.69 0 0 1-6.139-2.538 8.66 8.66 0 0 1 0-12.259 8.689 8.689 0 0 1 6.14-2.539H124.05c2.303 0 4.511.914 6.139 2.54a8.658 8.658 0 0 1 0 12.258 8.688 8.688 0 0 1-6.139 2.538Z"
      fill="url(#a)"
      fillOpacity={0.33}
      stroke="url(#b)"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={-7.061}
        y1={79.971}
        x2={42.797}
        y2={-28.593}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#00F8BE" />
        <Stop offset={1} stopColor="#7350FF" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={22.565}
        y1={47.069}
        x2={50.058}
        y2={-18.006}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#00F8BE" />
        <Stop offset={1} stopColor="#7350FF" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default SvgComponent

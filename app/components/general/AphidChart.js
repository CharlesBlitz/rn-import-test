import React from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import colors from '../../config/colors';
import {LineChart} from 'react-native-chart-kit';
import Svg, {Rect} from 'react-native-svg';

const screenWidth = Math.round(Dimensions.get('window').width);
export default function AphidChart(props) {
  let prop = props.props;
  let tooltipPos = prop.tooltipPos;
  let tooltipAction = prop.tooltipAction;
  let chartXLabel = prop.chartXLabel;
  let data1 = prop.data1;
  let data2 = prop.data2;
  return (
    <LineChart
      onDataPointClick={data => {
        props.props.tooltipAction(data);
      }}
      decorator={() => {
        const val = Math.round(tooltipPos.value);
        const widthVal = JSON.stringify(val).length * 10;
        return tooltipPos.visible ? (
          <View
            style={{
              position: 'absolute',
              top: tooltipPos.y,
              left: tooltipPos.x,
              width: widthVal,
              height: 30,
              zIndex: 1000,
            }}>
            <Svg>
              <Rect x={0} y={0} width={widthVal} height="30" fill="white" />
              <Text
                style={{
                  color: colors.black0A,
                  textAlign: 'center',
                  lineHeight: 30,
                }}>
                {val}
              </Text>
            </Svg>
          </View>
        ) : null;
      }}
      data={{
        labels: chartXLabel,
        datasets: [
          {
            data: data1,
            color: () => '#0084F4',
          },
          {
            data: data2,
            color: () => '#00F8BE',
          },
        ],
      }}
      width={screenWidth * 0.9} // from react-native
      height={220}
      // yAxisLabel="$"
      // yAxisSuffix="k"
      yAxisInterval={1} // optional, defaults to 1
      chartConfig={{
        backgroundColor: '#0A0A0A',
        backgroundGradientFrom: '#0A0A0A',
        backgroundGradientTo: '#0A0A0A',
        //decimalPlaces: 2, // optional, defaults to 2dp
        color: () => '#1d1d1d',
        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        // style: {
        //   borderRadius: 16,
        // },
        propsForDots: {
          r: '0',
          strokeWidth: '6',
          stroke: '#00F8BE',
        },
      }}
      bezier
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
    />
  );
}

function do_nothing() {}

const styles = StyleSheet.create({
  mainContainer2: {
    backgroundColor: colors.black0A,
    height: '100%',
    width: 'auto',
  },

  marginBLg: {
    marginBottom: '15%',
  },

  font10Grey: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    letterSpacing: 2,
    lineHeight: 24,
    fontWeight: '400',
  },

  dashTxt: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#0A0A0A',
    textAlign: 'left',
  },

  headingText: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: '5%',
  },

  bodyText: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 1,
    textAlign: 'left',
    marginBottom: '5%',
    opacity: 0.5,
  },

  body1: {
    fontSize: 22,
    color: colors.white,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'left',
  },

  body2: {
    fontSize: 13,
    color: colors.white,
    fontWeight: '400',
    letterSpacing: 1,
    textAlign: 'left',
    opacity: 0.5,
  },

  periodText: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: '5%',
    lineHeight: 24,
  },

  periodActive: {
    color: colors.black10,
    backgroundColor: colors.white,
  },

  periodInactive: {
    color: '#bababa',
  },

  fontWhite: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 28,
  },

  fontWhiteSm: {
    color: colors.white,
    // fontWeight: 'normal',
    fontSize: 20,
    fontWeight: '400',
  },
});

// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// // import { FontAwesome } from '@expo/vector-icons';
// //
// import colors from '@config/colors';
// import { scale } from '@config/CommonStyles';
//
// const StarRating = props => {
//   const [stars, setStars] = useState([]);
//   const { ratingValue, totalValue } = props;
//
//   useEffect(() => {
//     const starsArr = [];
//     for (var i = 1; i <= 5; i++) {
//       if (Number(ratingValue) >= i) {
//         starsArr.push(
//           <FontAwesome name="star" key={i} style={styles.ratingActiveImg} />
//         );
//       } else if (ratingValue > i - 1 && ratingValue < i) {
//         starsArr.push(
//           <FontAwesome
//             name="star-half-empty"
//             key={i}
//             style={styles.ratingActiveImg}
//           />
//         );
//       } else {
//         starsArr.push(
//           <FontAwesome name="star-o" key={i} style={styles.ratingImg} />
//         );
//       }
//     }
//     setStars(starsArr);
//   }, [ratingValue, totalValue]);
//
//   return (
//     <View style={styles.ratingContainer}>
//       {stars}
//       <Text style={styles.ratingValue}>{ratingValue}</Text>
//       <Text style={styles.totalValue}>({totalValue})</Text>
//     </View>
//   );
// };
//
// const styles = StyleSheet.create({
//   ratingActiveImg: {
//     color: colors.green,
//     fontSize: 17 * scale,
//     paddingRight: 5 * scale,
//     fontWeight: '400'
//   },
//   ratingContainer: {
//     alignItems: 'center',
//     backgroundColor: 'transparent',
//     flexDirection: 'row'
//   },
//   ratingImg: {
//     color: colors.gray6B,
//     fontSize: 17 * scale,
//     paddingRight: 5 * scale,
//     fontWeight: '400'
//   },
//   ratingValue: {
//     fontSize: 12 * scale,
//     color: 'white',
//     marginLeft: 5 * scale,
//     fontWeight: '400'
//   },
//   totalValue: {
//     fontSize: 12 * scale,
//     color: colors.gray,
//     marginLeft: 4 * scale,
//     fontWeight: '400'
//   }
// });
// export default StarRating;

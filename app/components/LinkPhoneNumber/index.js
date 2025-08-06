import routes from '../../navigation/routes';
import auth from '@react-native-firebase/auth';

// const fireAuth = getAuth();
export const linkNumber = async (phone_number, navigation) => {
  debugger
  try {
    const confirmationResult = await auth().verifyPhoneNumber(phone_number);

    // Переход к экрану подтверждения с verificationId
    if (confirmationResult) {
      console.log(confirmationResult);

      navigation.navigate(routes.PhoneConfirm, {
        verificationId: confirmationResult.verificationId,
        phoneNumber: phone_number,
      });
    }
    // navigation.navigate(routes.PhoneConfirm, {
    //   verificationId: confirmationResult.verificationId,
    //   phoneNumber: phone_number,
    // });
  } catch (error) {
    console.error(error);
    const currentUser = auth().currentUser;
    if (currentUser) {
      await currentUser.delete();
      navigation.navigate(routes.SIGNIN);
    }
  }
};
// export const linkNumber = async (phone_number, navigation) => {
//   debugger
//   try {
//     await auth()
//       .verifyPhoneNumber(phone_number)
//       .then(function (confirmationResult) {
//         console.log(confirmationResult);
//         navigation.navigate(routes.PhoneConfirm, {
//           verificationId: confirmationResult.verificationId,
//           phoneNumber: phone_number,
//         });
//       })
//       .catch(function (error) {
//         console.log(error);
//         const currentUser = auth().currentUser;
//         if (currentUser) {
//           currentUser.delete();
//           navigation.navigate(routes.SIGNIN);
//         }
//       });
//   } catch (err) {
//     console.log(err);
//   }
// };

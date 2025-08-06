import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import images from '../../config/images';
import colors from '../../config/colors';
import {LinearGradient} from 'react-native-svg';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import * as ImagePicker from 'react-native-image-picker';
import {scale} from '../../config/CommonStyles';
import {useSelector, useDispatch} from 'react-redux';
import {editUser, uploadAvatar} from '../../lib/thunk/authThunk';
import mime from 'mime';

const ShimmerPlaceHolder = createShimmerPlaceholder(LinearGradient);
const {height, width} = Dimensions.get('screen');
const aspectRatio = height / width;

export default function UploadImage() {
  const refRBSheet = useRef();
  const user = useSelector(state => state.userAuth.user);
  const dispatch = useDispatch(); // Получаем dispatch
  const [image, setImage] = useState(null);
  const [imageLoad, setImageLoad] = useState(false);
  const [imagePath, setImagePath] = useState('');

  useEffect(() => {
    if (user !== null) {
      setImage(user?.avtar);
    }
  }, [user]);

  const addImage = async () => {
    const options = {
      title: 'Select Image',
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    await ImagePicker.launchImageLibrary(options, async response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
      } else {
        let imageUri = response?.uri || response.assets?.[0]?.uri;
        imageUri =
          Platform.OS === 'android'
            ? imageUri
            : imageUri.replace('file://', '');

        let fileName = response?.fileName || response.assets?.[0]?.fileName;
        const mimeType = mime.getType(imageUri);
        if (imageUri) {
          try {
            const formData = new FormData();
            formData.append('file', {
              uri: imageUri,
              name: fileName,
              type: mimeType,
            });
            // passing to redux
            dispatch(
              uploadAvatar({
                data: formData,
                successCallback: imageId => {
                  console.log('Avatar uploaded successfully!');
                  dispatch(
                    editUser({data: {avtar: imageId}, userid: user?.id}),
                  );
                  setImage(imageUri); // Обновляем состояние с загруженным изображением
                },
                errorCallback: () => {
                  console.log('Failed to upload avatar.');
                },
              }),
            );
          } catch (error) {
            console.error('read file error:', error);
          }
        }
      }
    });
  };

  const addCameraImage = async () => {
    const options = {
      title: 'Take Photo',
      mediaType: 'photo',
      quality: 1,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    await ImagePicker.launchCamera(options, async response => {
      if (response.didCancel) {
        console.log('User cancelled camera picker');
      } else if (response.errorCode) {
        console.log('CameraPicker Error: ', response.errorMessage);
      } else {
        let imageUri = response.uri || response.assets?.[0]?.uri;
        let fileName = response.fileName || response.assets?.[0]?.fileName;

        imageUri =
          Platform.OS === 'android'
            ? imageUri
            : imageUri.replace('file://', '');

        const mimeType = mime.getType(imageUri);

        if (imageUri) {
          const formData = new FormData();
          formData.append('file', {
            uri: imageUri,
            name: fileName,
            type: mimeType,
          });

          dispatch(
            uploadAvatar({
              data: formData,
              successCallback: imageId => {
                console.log('Avatar uploaded successfully!');
                dispatch(editUser({data: {avtar: imageId}, userid: user?.id}));
                setImage(imageUri); // Обновляем состояние с загруженным изображением
              },
              errorCallback: () => {
                console.log('Failed to upload avatar.');
              },
            }),
          );
        }
      }
    });
  };

  const removeImage = async () => {
    setImageLoad(false);
    dispatch(
      editUser({
        data: {
          avtar: null,
          successCallback: () => {
            setImage(null);
          },
        },
        userid: user?.id,
      }),
    );
  };

  return (
    <View
      style={[
        imageUploaderStyles.imageContainer,
        {
          backgroundColor: !image ? colors.white : colors.black0A,
        },
      ]}>
      <View
        style={[
          imageUploaderStyles.container,
          {
            borderWidth: image ? 0 : 2,
            height: !image ? 96 * scale : 96 * scale,
            width: !image ? 96 * scale : 96 * scale,
            borderRadius: !image ? 48 * scale : 48 * scale,
          },
        ]}>
        {image ? (
          <>
            {imageLoad === false && (
              <ShimmerPlaceHolder
                LinearGradient={LinearGradient}
                style={imageUploaderStyles.imageLoaderStyle}
              />
            )}
            <TouchableOpacity onPress={() => refRBSheet.current.open()}>
              <Image
                source={{uri: image}}
                style={imageUploaderStyles.defaultImageStyle}
                resizeMode="cover"
                onLoadStart={() =>
                  Platform.OS === 'android'
                    ? console.log('Ok')
                    : setImageLoad(false)
                }
                onLoadEnd={() => setImageLoad(true)}
              />
            </TouchableOpacity>
          </>
        ) : (
          <View style={[imageUploaderStyles.uploadBtnContainer]}>
            <TouchableOpacity
              onPress={() => refRBSheet.current.open()}
              style={imageUploaderStyles.uploadBtn}>
              <Image
                source={images.cameraImage}
                style={imageUploaderStyles.defaultImageContainer}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        height={
          aspectRatio > 1.6
            ? image
              ? height * 0.45
              : height * 0.4
            : image
            ? height * 0.32
            : height * 0.3
        }
        customStyles={{
          wrapper: {
            backgroundColor: 'transparent',
          },
          draggableIcon: {
            backgroundColor: colors.white,
          },
          container: {
            backgroundColor: colors.black0A,
          },
        }}>
        <View style={imageUploaderStyles.bottomSheetContainer}>
          <Text style={imageUploaderStyles.chooseOptionText}>
            Choose profile photo
          </Text>
          <View style={imageUploaderStyles.horizontalDraw} />
          <TouchableOpacity
            onPress={addImage}
            style={imageUploaderStyles.cameraContainer}>
            <Text
              style={[
                imageUploaderStyles.chooseLibrary,
                {color: colors.primary},
              ]}>
              Choose from library
            </Text>
          </TouchableOpacity>
          <View style={imageUploaderStyles.horizontalDrawTop} />
          <TouchableOpacity
            onPress={addCameraImage}
            style={imageUploaderStyles.galleryContainer}>
            <Text
              style={[
                imageUploaderStyles.chooseLibrary,
                {color: colors.primary},
              ]}>
              Take photo
            </Text>
          </TouchableOpacity>
          {image && (
            <>
              <View style={imageUploaderStyles.horizontalDrawTop} />
              <TouchableOpacity
                onPress={removeImage}
                style={imageUploaderStyles.galleryContainer}>
                <Text
                  style={[
                    imageUploaderStyles.chooseLibrary,
                    {color: colors.red},
                  ]}>
                  Remove current photo
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
        <TouchableOpacity
          style={[imageUploaderStyles.button]}
          onPress={() => refRBSheet.current.close()}>
          <Text style={imageUploaderStyles.text}>{'Cancel'}</Text>
        </TouchableOpacity>
      </RBSheet>
    </View>
  );
}
export const imageUploaderStyles = StyleSheet.create({
  container: {
    backgroundColor: colors.black,

    borderWidth: 1,
    borderColor: colors.gray1A,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#272829',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    // width: '100%',
    marginVertical: 15,

    marginHorizontal: 10,
  },
  imageContainer: {
    // top: -40 * scale  ,
    // left:20,
    // marginRight: 20,
    width: 96 * scale,
    height: 96 * scale,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 48 * scale,
  },
  uploadBtnContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    //    right:0,
    //    alignSelf:'center',
    //    justifyContent:'center'
    //    bottom:0,
    //    backgroundColor:'lightgrey',
    //    width:'100%',
    //    height:'30%',
  },
  uploadBtn: {
    //    display:'flex',
    //    alignItems:"center",
    //    alignSelf:'center',
    //    justifyContent:'center'
  },
  uploadText: {
    fontSize: 10,
  },
  saveButton: {},
  defaultImageContainer: {
    width: 30,
    height: 28,
    backgroundColor: 'transparent',
  },
  defaultImageStyle: {
    aspectRatio: 3 / 3,
  },
  imageLoaderStyle: {
    position: 'absolute',
    aspectRatio: 3 / 3,
  },
  bottomSheetContainer: {
    backgroundColor: '#272829',
    // paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 10,
    // borderRadius: 10,
    marginHorizontal: 10,
  },
  chooseOptionText: {
    textAlign: 'center',
    marginBottom: 20,
    color: colors.offWhite,
  },
  cameraContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  chooseLibrary: {
    paddingTop: 0,
    fontSize: 19,
    fontWeight: '700',
  },
  galleryContainer: {
    flexDirection: 'row',
    marginTop: 20,
    alignSelf: 'center',
  },
  text: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: '700',
  },
  horizontalDraw: {
    borderBottomColor: colors.gray6B,
    borderBottomWidth: 1,
    marginBottom: 17,
  },
  horizontalDrawTop: {
    borderBottomColor: colors.gray6B,
    borderBottomWidth: 1,
    marginTop: 17,
  },
});

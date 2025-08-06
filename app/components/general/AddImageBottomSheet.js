import React, {forwardRef} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import colors from '../../config/colors';
import {scale} from '../../config/CommonStyles'; // Подключите стили, если они переиспользуются

const AddImageBottomSheet = forwardRef(
  (
    {height, title = 'Choose an option', options = [], onClose = () => {}},
    ref,
  ) => {
    return (
      <RBSheet
        ref={ref}
        closeOnDragDown={true}
        closeOnPressMask={false}
        height={height}
        onClose={onClose}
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
          <Text style={imageUploaderStyles.chooseOptionText}>{title}</Text>
          <View style={imageUploaderStyles.horizontalDraw} />
          {options.map((option, index) => (
            <View key={index}>
              <TouchableOpacity
                onPress={option.action}
                style={imageUploaderStyles.cameraContainer}>
                <Text
                  style={[
                    imageUploaderStyles.chooseLibrary,
                    {color: option.color || colors.primary},
                  ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
              {index < options.length - 1 && (
                <View style={imageUploaderStyles.horizontalDrawTop} />
              )}
            </View>
          ))}
        </View>
        <TouchableOpacity
          style={[imageUploaderStyles.button]}
          onPress={() => ref.current.close()}>
          <Text style={imageUploaderStyles.text}>{'Cancel'}</Text>
        </TouchableOpacity>
      </RBSheet>
    );
  },
);

export default AddImageBottomSheet;

const imageUploaderStyles = StyleSheet.create({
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
    // marginTop: 10,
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
    height: 35 * scale,
    paddingVertical: 3,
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

import React, {useRef, useState, useEffect} from 'react';
import {SafeAreaView} from 'react-native';
import {WebView} from 'react-native-webview';
import Container from '../../../components/general/Container';
import WebViewHeader from '../../../components/general/WebViewHeader';
import {useNavigation} from '@react-navigation/core';

export default function WebViewScreen({route}) {
  const {selectedWebURL, image} = route.params;
  const navigation = useNavigation();
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const handleBackPress = () => {
    if (webViewRef.current && canGoBack) {
      webViewRef.current.goBack();
    } else {
      navigation.goBack();
    }
  };

  const handleForwardPress = () => {
    if (webViewRef.current && canGoForward) {
      webViewRef.current.goForward();
    }
  };

  const handleNavigationStateChange = navState => {
    setCanGoBack(navState.canGoBack);
    setCanGoForward(navState.canGoForward);
  };

  return (
    <Container>
      <WebViewHeader
        props={navigation}
        image={image}
        leftButtonCallback={handleBackPress}
        rightButtonCallback={handleForwardPress}
        // canGoBack={canGoBack}
        canGoForward={canGoForward}
      />
      <SafeAreaView style={{flex: 1}}>
        <WebView
          ref={webViewRef}
          source={{uri: selectedWebURL}}
          onNavigationStateChange={handleNavigationStateChange}
        />
      </SafeAreaView>
    </Container>
  );
}

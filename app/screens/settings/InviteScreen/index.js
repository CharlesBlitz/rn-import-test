import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Feather from 'react-native-vector-icons/Feather';

import Container from '../../../components/general/Container';
import Content from '../../../components/general/Content';
import TextField from '../../../components/general/TextField';
import ComingModal from '../../../components/general/ComingModal';
import LoadingOverlay from '../../../components/LoadingOverlay';
import ImageCard from '../../../components/general/imageCard';

import routes from '../../../navigation/routes';
import images from '../../../config/images';
import AphidLogoWhite from '../../../assets/icons/aphidLogoWhite';
import styles from './styles';
import colors from '../../../config/colors';

const InviteScreen = () => {
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [isComing, setIsComing] = useState(false);
  const [searchText, setSearchText] = useState('');
  // const [chip1Active, setChip1Active] = useState(true);
  // const [chip2Active, setChip2Active] = useState(false);
  // const [chip3Active, setChip3Active] = useState(false);
  // const [chip4Active, setChip4Active] = useState(false);

  const updateSearch = search => {
    setSearchText(search);
  };

  const addSelectedPluginToState = (name, description, image, plugins) => {
    navigation.navigate(routes.PLUGIN, {
      selectedNameOfClone: name,
      selectedCloneDescription: description,
      selectedCloneImage: image,
      pluginsAttached: plugins,
    });
  };

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  return (
    <Container>
      <Content style={styles.content}>
        <View style={styles.carouselImgContainer2}>
          <AphidLogoWhite />
        </View>
        <Text style={styles.title}>Invite Connections</Text>
        <View style={styles.doubleCardContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('InviteSms')}>
            <ImageCard cloneImage={images.smsIco} />
          </TouchableOpacity>
          {/* <TouchableOpacity onPress={toggleIsComing}>
        <ImageCard
          cloneImage={images.smsIco}
        />
      </TouchableOpacity> */}
          {/* <TouchableOpacity onPress={toggleIsComing}>
        <ImageCard
          cloneImage={images.twiterIco}
        />
      </TouchableOpacity>
    </View>
    <View style={styles.doubleCardContainer2}>
      <TouchableOpacity onPress={toggleIsComing}>
        <ImageCard
          cloneImage={images.facebookIco}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={toggleIsComing}>
        <ImageCard
          cloneImage={images.linkedInIco}
        />
      </TouchableOpacity> */}
        </View>
      </Content>
      <TouchableOpacity
        onPress={() => navigation.navigate(routes.SETTINGSHOME)}
        style={styles.skipTextContainer}>
        <Text style={styles.agreeText}>Skip</Text>
      </TouchableOpacity>
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default InviteScreen;

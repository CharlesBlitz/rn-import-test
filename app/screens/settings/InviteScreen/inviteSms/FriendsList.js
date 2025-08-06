import React, {useEffect, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import Container from '../../../../components/general/Container';
import TextField from '../../../../components/general/TextField';
import LoadingOverlay from '../../../../components/LoadingOverlay';
import InviteList from '../../../../components/InviteFriends/InviteList.js';
import ComingModal from '../../../../components/general/ComingModal';
import colors from '../../../../config/colors';
import styles from './styles';
import BackButton from '../../../../components/general/BackButton';
const FriendsList = props => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  // const [showPopover, setShowPopover] = useState(false);
  const [showPopover, setShowPopover] = useState({
    first: false,
  });
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [availableContacts, setAvailableContacts] = useState(
    props.route.params.available,
  );
  const [searchAvailableContacts, setSearchAvailableContacts] = useState([]);
  const fetchAllData = () => {
    console.log('Fetch=====>');
  };

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const updateSearch = search => {
    setSearchText(search);

    let filterAvailableContact = [...availableContacts];
    const filteredAvailableContacts = filterAvailableContact.filter(contact =>
      contact?.name?.toLowerCase()?.includes(search.trim().toLowerCase()),
    );
    setSearchAvailableContacts(filteredAvailableContacts);
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />

          <ScrollView style={styles.containerStyle}>
            <View style={styles.topNavContainer}>
              <TextField
                placeholder="Search"
                placeholderTextColor={colors.gray}
                onChangeText={updateSearch}
                containerStyle={styles.searchBar}
                value={searchText}
              />
            </View>

            {availableContacts.length > 0 && (
              <InviteList
                activityItems={
                  searchText == '' ? availableContacts : searchAvailableContacts
                }
                // datestring={datestring}
                refreshFunc={fetchAllData()}
                loading={loading}
                already={true}
              />
            )}

            <View style={styles.buffer} />
          </ScrollView>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default FriendsList;

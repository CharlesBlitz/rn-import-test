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
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
// import * as Contacts from 'expo-contacts';
import {getAphidContacts} from '../../../../utils/hooks/getAphidContacts';
import BackButton from '../../../../components/general/BackButton';
import Content from '../../../../components/general/Content';
import {scale} from '../../../../config/CommonStyles';
import routes from '../../../../navigation/routes';
const InviteSms = () => {
  const navigation = useNavigation();
  const [isComing, setIsComing] = useState(false);
  // const [showPopover, setShowPopover] = useState(false);
  const [showPopover, setShowPopover] = useState({
    first: false,
  });
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [contacts, setContacts] = useState([]);
  const [searchContacts, setSearchContacts] = useState([]);
  const [availableContacts, setAvailableContacts] = useState([]);
  const [searchAvailableContacts, setSearchAvailableContacts] = useState([]);

  const fetchAllData = () => {
    console.log('Fetch=====>');
  };

  const toggleIsComing = () => {
    setIsComing(!isComing);
  };

  const updateSearch = search => {
    setSearchText(search);

    let filterContact = [...contacts];
    const filteredContacts = filterContact.filter(
      contact =>
        contact.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        (contact?.phoneNumbers?.length > 0 &&
          contact?.phoneNumbers[0]?.number
            .toLowerCase()
            .includes(search.trim().toLowerCase())),
    );
    let filterAvailableContact = [...availableContacts];
    const filteredAvailableContacts = filterAvailableContact.filter(contact =>
      contact?.name?.toLowerCase()?.includes(search.trim().toLowerCase()),
    );
    setSearchAvailableContacts(filteredAvailableContacts);
    setSearchContacts(filteredContacts);
  };

  const contactsPermissions = async () => {
    // const {status} = await Contacts.requestPermissionsAsync();
    // if (status === 'granted') {
    //   const {data} = await Contacts.getContactsAsync({
    //     fields: [
    //       Contacts.PHONE_NUMBERS,
    //       Contacts.EMAILS,
    //       // Contacts.DATES,
    //       Contacts.IMAGE,
    //     ],
    //     pageSize: 20,
    //     pageOffset: 0,
    //   });
    //   return data;
    // }
  };
  const getAlreadyContacts = async () => {
    getAphidContacts().then(async res => {
      let data = await contactsPermissions();
      setContacts(data);
      setAvailableContacts(res);
      setLoading(false);
    });
  };
  useEffect(() => {
    getAlreadyContacts();
  }, []);
  // const datestring = date =>
  //   (datestring =
  //     ('0' + (date.getMonth() + 1).toString()).substr(-2) +
  //     '/' +
  //     ('0' + date.getDate().toString()).substr(-2) +
  //     '/' +
  //     date.getFullYear().toString().substr(2));
  console.log('SADDasdasdsada', contacts);
  console.log('DASdsadasdas', loading);
  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <BackButton props={navigation} />

          <ScrollView style={styles.containerStyle}>
            {/* <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={30} color="#fff" />
          </TouchableOpacity> */}
            {/* <Text style={styles.SmsText}>SMS</Text> */}
            <View style={styles.topNavContainer}>
              <TextField
                placeholder="Search"
                placeholderTextColor={colors.gray}
                onChangeText={updateSearch}
                containerStyle={styles.searchBar}
                value={searchText}
              />
            </View>
            <View style={styles.gridTextContainer}>
              <Text style={styles.gridActivityTitle}>Already in Aphid</Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(routes.FRIENDS_LIST, {
                    available: availableContacts,
                  })
                }>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            {availableContacts.length > 0 && (
              <InviteList
                activityItems={
                  searchText == ''
                    ? availableContacts.slice(0, 2)
                    : searchAvailableContacts.slice(0, 2)
                }
                // datestring={datestring}
                refreshFunc={fetchAllData()}
                loading={loading}
                already={true}
              />
            )}
            <View style={styles.gridTextContainer}>
              <Text style={styles.gridActivityTitle}>Invite</Text>
            </View>
            {contacts.length > 0 ? (
              <InviteList
                activityItems={searchText == '' ? contacts : searchContacts}
                // datestring={datestring}
                refreshFunc={fetchAllData()}
                loading={loading}
                already={false}
              />
            ) : (
              <ScrollView
                refreshControl={
                  <RefreshControl
                    refreshing={loading}
                    onRefresh={() => fetchAllData()}
                    tintColor={colors.green}
                  />
                }
                contentContainerStyle={styles.noActivityContainer}>
                <Text style={styles.noActivity}>No Activity</Text>
              </ScrollView>
            )}
            <View style={styles.buffer} />
          </ScrollView>
        </>
      )}
      <ComingModal isVisable={isComing} close={toggleIsComing} />
    </Container>
  );
};

export default InviteSms;

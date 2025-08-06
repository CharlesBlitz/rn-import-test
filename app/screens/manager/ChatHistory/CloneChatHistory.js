import React, {useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import Container from '../../../components/general/Container';
import BackButton from '../../../components/general/BackButton';
import LoadingOverlay from '../../../components/LoadingOverlay';
import TextField from '../../../components/general/TextField';
import styles from './styles';
import colors from '../../../config/colors';
import {scale} from '../../../config/CommonStyles';
import {mockData} from './mockData';

export const CloneChatHistory = props => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const clone = props?.route?.params || {};
  const [selectedCardId, setSelectedCardId] = useState(null);

  const renderItem = ({item}) => {
    const isSelected = item.id === selectedCardId;

    return (
      <TouchableOpacity
        style={[
          styles.dialogCard,
          {backgroundColor: isSelected ? colors.green : colors.black},
        ]}
        onPress={() => setSelectedCardId(item.id)}>
        <View style={styles.dialogCardContent}>
          <Image source={item.avatar} style={styles.avatar} />
          <View style={styles.textContent}>
            <Text
              style={[
                styles.name,
                {color: isSelected ? colors.black : colors.green},
              ]}>
              {item.name}
            </Text>
            <Text
              style={[
                styles.title,
                {color: isSelected ? colors.black : colors.white},
              ]}>
              {item.title}
            </Text>
            <Text style={[styles.message, {color: colors.gray}]}>
              {item.message}
            </Text>
          </View>
          <Text style={[styles.time, {color: colors.gray}]}>{item.time}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Container>
      {loading ? (
        <LoadingOverlay />
      ) : (
        <>
          <View style={{left: -10 * scale}}>
            <BackButton props={navigation} />
          </View>

          <View style={styles.content}>
            <View style={styles.contentContainer}>
              {/* Верхняя часть, которая не прокручивается */}
              <View style={{marginBottom: 25 * scale}}>
                <Image
                  source={
                    typeof clone.image === 'string'
                      ? {uri: clone.image}
                      : clone.image
                  }
                  style={styles.cloneImage}
                />
                <Text style={styles.cloneNameText}>{clone.name}</Text>
                <Text style={styles.cloneTypeText}>{clone.description}</Text>
              </View>
              <View style={{marginBottom: 10 * scale}}>
                <Text style={styles.searchLabel}>
                  {'Website Chatbot History'}
                </Text>
                <View style={{width: '100%'}}>
                  <TextField
                    placeholder="Search"
                    placeholderTextColor={colors.gray}
                    style={styles.textField}
                  />
                </View>
              </View>

              <FlatList
                data={mockData}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                style={styles.dialogsContainer}
              />
            </View>
          </View>
        </>
      )}
    </Container>
  );
};

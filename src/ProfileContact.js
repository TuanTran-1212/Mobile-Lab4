import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ContactThumb from './ContactThumb';
import DetailListItem from './DetailListItem';
import { IconButton } from 'react-native-paper';
import { toggleFavorite } from './Store';

const ProfileContact = ({ route }) => {
  const { contact } = route.params;
  const { id, avatar, name, email, phone, cell, favorite } = contact;
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts);

  const updateFavorite = async () => {
    dispatch(toggleFavorite(id));
    try {
      await AsyncStorage.setItem('contacts', JSON.stringify(contacts));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.avatarSection}>
        <ContactThumb avatar={avatar} name={name} phone={phone}/>
      </View>
      <View style={styles.detailsSection}>
        <DetailListItem icon="mail" title="Email" subtitle={email}/>
        <DetailListItem icon="phone" title="Work" subtitle={phone} />
        <DetailListItem icon="smartphone" title="Personal" subtitle={cell} />
        <View style={{ alignItems: 'center' }}>
          <IconButton
            icon={favorite ? 'star' : 'star-outline'}
            iconColor="#663399"
            size={40}
            onPress={updateFavorite}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  avatarSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'blue',
  },
  detailsSection: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default ProfileContact;
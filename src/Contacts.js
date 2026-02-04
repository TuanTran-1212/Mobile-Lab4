import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ContactListItem from './ContactListItem';
import { fetchContactsSuccess } from './Store';
import { mapContacts } from './Store';

const Contacts = ({ navigation }) => {
  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts || []);

  console.log('Contacts component - current redux contacts:', contacts.length, contacts);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('Start loading contacts...');
        const stored = await AsyncStorage.getItem('contacts');
        if (stored) {
          const parsed = JSON.parse(stored);
          console.log('Loaded from AsyncStorage:', parsed.length);
          dispatch(fetchContactsSuccess(parsed));
        } else {
          console.log('Fetch from API...');
          const res = await fetch('https://randomuser.me/api/?results=50');
          const json = await res.json();
          const mapped = json.results.map(mapContacts);
          console.log('Fetched data:', mapped.length);
          dispatch(fetchContactsSuccess(mapped));
          await AsyncStorage.setItem('contacts', JSON.stringify(mapped));
        }
      } catch (err) {
        console.error('Load contacts error:', err);
      }
    };

    loadData();
  }, [dispatch]);

  // Sắp xếp (như PDF yêu cầu)
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <View style={{ flex: 1 }}>
      {contacts.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading contacts...</Text>
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={item => item.id}  // dùng id từ uuid, an toàn hơn phone
          renderItem={({ item }) => (
            <ContactListItem
              name={item.name}
              avatar={item.avatar}
              phone={item.phone}
              onPress={() => navigation.navigate('ProfileContact', { contact: item })}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    flex: 1,
    paddingLeft: 10,
    paddingRight: 10,
  },
});

export default Contacts;
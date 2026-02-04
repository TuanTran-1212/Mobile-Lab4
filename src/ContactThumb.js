import React from 'react';
import { StyleSheet, View, TouchableOpacity, Image, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PropTypes from 'prop-types';

const ContactThumb = ({ name, phone, avatar, textColor, onPress }) => {
  const ImageContact = onPress ? TouchableOpacity : View;
  return (
    <View style={styles.container}>
      <ImageContact onPress={onPress}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
      </ImageContact>
      {name && <Text style={[styles.name]}>{name}</Text>}
      {phone && (
        <View style={styles.phoneSection}>
          <Icon name="phone" size={16} style={{ color: "#fff" }} />
          <Text style={[styles.phone]}>{phone}</Text>
        </View>
      )}
    </View>
  );
};

ContactThumb.propTypes = {
  name: PropTypes.string,
  avatar: PropTypes.string,
  phone: PropTypes.string,
  onPress: PropTypes.func,
};

ContactThumb.defaultProps = {
  textColor: 'white',
  onPress: null,
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    marginHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderColor: 'white',
    borderWidth: 2,
  },
  name: {
    fontSize: 24,
    marginTop: 24,
    marginBottom: 2,
    fontWeight: 'bold',
    color: '#fff',
  },
  phoneSection: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phone: {
    color: '#fff',
    marginLeft: 4,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ContactThumb;
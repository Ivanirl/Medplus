import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileScreen = () => {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    address: '123 Main St, Cityville',
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.profileHeader}>
            <Icon name="account-circle" size={80} color="#3a7bd5" />
            <Text style={styles.name}>{user.name}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Icon name="email" size={20} color="#666" />
            <Text style={styles.detailText}>{user.email}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Icon name="phone" size={20} color="#666" />
            <Text style={styles.detailText}>{user.phone}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Icon name="home" size={20} color="#666" />
            <Text style={styles.detailText}>{user.address}</Text>
          </View>
        </Card.Content>
      </Card>

      <Button 
        mode="outlined" 
        textColor='black'
        style={styles.button}
        onPress={() => {}}
      >
        Edit Profile
      </Button>
      <Button 
        mode="outlined" 
        textColor='black'
        style={styles.button}
        onPress={() => {}}
      >
        Payment Methods
      </Button>
      <Button 
        textColor='#fff'
        buttonColor='red'
        style={styles.button}
        mode="contained"
        onPress={() => {}}
      >
        Logout
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 16,
  },
  button: {
    marginBottom: 12,
  },
});

export default ProfileScreen;
import React, { useState } from 'react';
import { View, Text, StyleSheet,  Modal, ScrollView } from 'react-native';
import { Card, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      
      <Card style={styles.card}>
        <Card.Content style={styles.cardio}>
          <Text style={styles.cardTitle} >Upcoming Refills...</Text>
          <Text marginBottom='8' fontWeight='bold'>Lisinopril - Refill by Jul 15</Text>
          <Text>Metformin - Refill by Jul 20</Text>
          <Icon name='pill' style={styles.pill} size={70} color='#3a7bd5' />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <Button mode="contained" textColor='white' style={styles.button2} onPress={() => setShowModal(true)}>
            Request Refill
          </Button>
          <Button mode="outlined" style={styles.button} textColor='black' onPress={() => navigation.navigate('Chat')}>
            Chat with Pharmacist
          </Button>
        </Card.Content>
      </Card>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showModal}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Icon 
              name="pill" 
              size={80} 
              color="#3a7bd5" 
              style={styles.modalIcon}
            />
            <Text style={styles.modalTitle}>Payment Plan Required</Text>
            <Text style={styles.modalText}>
              You need to set up a payment plan to request for medication refill. You can do that on the profile page.
            </Text>
            <Button
              mode="contained"
              textColor='white'
              onPress={() => setShowModal(false)}
              style={styles.modalButton}
            >
              Set up later
            </Button>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    marginBottom: 16,
  },
  cardio:{    
    backgroundColor: '#eaf7fa',
    padding: 16,
    paddingTop: 39,
    paddingBottom: 46,
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
  },
  pill: {
    size: 20,
    marginTop: 19,
    position: 'absolute',
    right: 15,
    top: 25, 
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalIcon: {
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  modalButton: {
    width: '100%',
  },
});

export default HomeScreen;
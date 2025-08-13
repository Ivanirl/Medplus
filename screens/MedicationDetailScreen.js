import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Button } from 'react-native-paper';

const MedicationDetailScreen = ({ route }) => {
  const { medication } = route.params;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>{medication.name}</Text>
          <Text style={styles.detail}>Dosage: {medication.dosage}</Text>
          <Text style={styles.detail}>Next Refill: {medication.nextRefill}</Text>
          <Text style={styles.detail}>Remaining Refills: {medication.remainingRefills}</Text>
        </Card.Content>
      </Card>

      <View style={styles.actions}>
        <Button 
          mode="contained" 
          style={styles.button}
          onPress={() => {}}
        >
          Request Refill
        </Button>
        <Button 
          mode="outlined" 
          style={styles.button}
          onPress={() => {}}
        >
          Set Reminder
        </Button>
        <Button 
          mode="outlined" 
          style={styles.button}
          onPress={() => {}}
        >
          Delivery Options
        </Button>
      </View>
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detail: {
    fontSize: 16,
    marginBottom: 8,
  },
  actions: {
    marginTop: 16,
  },
  button: {
    marginBottom: 12,
  },
});

export default MedicationDetailScreen;
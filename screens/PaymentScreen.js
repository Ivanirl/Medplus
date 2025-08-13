import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, Button, TextInput } from 'react-native-paper';
import { CardField, useStripe } from '@stripe/stripe-react-native';

const PaymentScreen = () => {
  const [amount, setAmount] = useState('20.00');
  const [cardDetails, setCardDetails] = useState(null);
  const { confirmPayment } = useStripe();

  const handlePayment = async () => {
    console.log('Payment would be processed here');
    alert('Payment would be processed in a real app');
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Payment Details</Text>
          
          <TextInput
            label="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            style={styles.input}
          />
          
          <CardField
            postalCodeEnabled={true}
            placeholder={{
              number: '4242 4242 4242 4242',
            }}
            cardStyle={styles.cardField}
            style={styles.cardFieldContainer}
            onCardChange={(cardDetails) => {
              setCardDetails(cardDetails);
            }}
          />
          
          <Button 
            mode="contained" 
            style={styles.button}
            onPress={handlePayment}
            disabled={!cardDetails?.complete}
          >
            Pay ${amount}
          </Button>
        </Card.Content>
      </Card>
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  cardField: {
    backgroundColor: '#FFFFFF',
    textColor: '#000000',
  },
  cardFieldContainer: {
    height: 50,
    marginVertical: 16,
  },
  button: {
    marginTop: 16,
  },
});

export default PaymentScreen;
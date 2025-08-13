// import React from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// import { Card, Button } from 'react-native-paper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useNavigation } from '@react-navigation/native';

// const medications = [
//   {
//     id: '1',
//     name: 'Lisinopril',
//     dosage: '10mg',
//     nextRefill: '2023-12-15',
//     remainingRefills: 2,
//   },
//   {
//     id: '2',
//     name: 'Metformin',
//     dosage: '500mg',
//     nextRefill: '2023-12-20',
//     remainingRefills: 1,
//   },
// ];

// const MedicationsScreen = () => {
//   const navigation = useNavigation();

//   const renderItem = ({ item }) => (
//     <TouchableOpacity 
//       onPress={() => navigation.navigate('MedicationDetail', { medication: item })}
//     >
//       <Card style={styles.card}>
//         <Card.Content>
//           <View style={styles.medicationHeader}>
//             <Text style={styles.medicationName}>{item.name}</Text>
//             <Icon name="chevron-right" size={24} />
//           </View>
//           <Text>Dosage: {item.dosage}</Text>
//           <Text>Next Refill: {item.nextRefill}</Text>
//           <Text>Remaining Refills: {item.remainingRefills}</Text>
//         </Card.Content>
//       </Card>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={medications}
//         renderItem={renderItem}
//         keyExtractor={item => item.id}
//         contentContainerStyle={styles.list}
//       />
//       <Button 
//         mode="contained"
//         textColor="#fff"  
//         style={styles.addButton}
//         onPress={() => {}}
//       >
//         Add Medication
//       </Button>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   list: {
//     padding: 16,
//   },
//   card: {
//     marginBottom: 16,
//   },
//   medicationHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   medicationName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   addButton: {
//     margin: 16,    
//   },
// });

// export default MedicationsScreen;


import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Modal, Text } from 'react-native';
import { Card, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const MedicationsScreen = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);

  const medications = [
    {
      id: '1',
      name: 'Lisinopril',
      dosage: '10mg',
      nextRefill: '2023-12-15',
      remainingRefills: 2,
    },
    {
      id: '2',
      name: 'Metformin',
      dosage: '500mg',
      nextRefill: '2023-12-20',
      remainingRefills: 1,
    },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('MedicationDetail', { medication: item })}
    >
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.medicationHeader}>
            <Text style={styles.medicationName}>{item.name}</Text>
            <Icon name="chevron-right" size={24} />
          </View>
          <Text>Dosage: {item.dosage}</Text>
          <Text>Next Refill: {item.nextRefill}</Text>
          <Text>Remaining Refills: {item.remainingRefills}</Text>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={medications}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
      
      <Button 
        mode="contained" 
        style={styles.addButton}
        textColor='white'
        onPress={() => setShowModal(true)}
      >
        Add Medication
      </Button>

      {/* Modal for adding medications */}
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
            <Text style={styles.modalTitle}>Prescription Required</Text>
            <Text style={styles.modalText}>
              Sorry, you need to visit our pharmacy in person to add new medications to your list.
            </Text>
            <Button
              mode="contained"
              textColor='white'
              onPress={() => setShowModal(false)}
              style={styles.modalButton}
            >
              OK, I Understand
            </Button>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  medicationName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    margin: 16,
  },
  // Modal styles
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

export default MedicationsScreen;
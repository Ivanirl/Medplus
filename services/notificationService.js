import * as Notifications from 'expo-notifications';

export const scheduleMedicationReminder = async (medication) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `Time to refill ${medication.name}`,
      body: `Your ${medication.name} prescription is due for a refill on ${medication.refillDate}`,
      data: { medicationId: medication.id },
    },
    trigger: { 
      date: new Date(new Date(medication.refillDate).getTime() - 24 * 60 * 60 * 1000)
    },
  });
};

export const setupNotifications = async () => {
  await Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  const { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    await Notifications.requestPermissionsAsync();
  }
};
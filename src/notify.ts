import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

const id = 'mooo-rotina-diaria';
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
export async function setReminder(value?: string) {
  if (!value) {
    await Notifications.cancelScheduledNotificationAsync(id);
    return;
  }
  if (Platform.OS === 'android')
    await Notifications.setNotificationChannelAsync('rotina', {
      name: 'Hora de brincar',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  const status = await Notifications.requestPermissionsAsync();
  if (!status.granted)
    throw new Error('Permita notificações nos ajustes do aparelho para receber lembretes.');
  const [hour, minute] = value.split(':').map(Number);
  await Notifications.scheduleNotificationAsync({
    identifier: id,
    content: { title: 'Mooo Babys', body: 'Um tempinho para brincar? Veja a rotina de hoje.' },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      channelId: 'rotina',
    },
  });
}

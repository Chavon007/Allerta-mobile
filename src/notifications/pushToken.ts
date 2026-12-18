
import {
  getMessaging,
  getToken,
  onTokenRefresh,
  deleteToken,
} from "@react-native-firebase/messaging";

import { saveDeviceToken, deleteDeviceToken } from "@/api/deviceToken";
import { ensureNotificationPermission } from "@/hooks/useNotificationPermission";


export async function registerPushToken(): Promise<void> {
  try {
    

    const allowed = await ensureNotificationPermission();
   

    if (!allowed) return;

    const messagingInstance = getMessaging();
    const token = await getToken(messagingInstance);

    

    if (token) {
      const response = await saveDeviceToken(token);
      
    }
  } catch (e) {
    
  }
}



// Call once; returns the unsubscribe function
export function listenForTokenRefresh() {
  const messagingInstance = getMessaging();

  return onTokenRefresh(messagingInstance, async (newToken: string) => {
    try {
      await saveDeviceToken(newToken);
    } catch (e) {
      
    }
  });
}

export const unregisterPushToken = async (): Promise<void> => {
  try {
    const messagingInstance = getMessaging();
    const token = await getToken(messagingInstance);

    if (token) await deleteDeviceToken(token);

    await deleteToken(messagingInstance);
  } catch (e) {
    
  }
};


import apiClient from "@/service/api";
import { Platform } from "react-native";

export const saveDeviceToken = async (token: string) => {
  const response = await apiClient.post("/notifications/device-token", {
    token,
    platform: Platform.OS === "ios" ? "ios" : "android",
  });

  return response.data;
};

export const deleteDeviceToken = async (token: string) => {
  const response = await apiClient.delete("/notifications/device-delete", {
    data: { token },
  });

  return response.data;
};

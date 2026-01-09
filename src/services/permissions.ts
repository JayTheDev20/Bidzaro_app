import Constants from 'expo-constants';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PERMISSION_CHECK_KEY = 'last_permission_check';
const DAYS_BEFORE_RECHECK = 7; // Re-prompt after 7 days if denied

export interface PermissionStatus {
  notifications: boolean;
  location: boolean;
  media: boolean;
  allGranted: boolean;
}

/**
 * Check if we should ask for permissions again
 * Returns true if:
 * 1. First time launching
 * 2. More than DAYS_BEFORE_RECHECK days have passed since last check
 */
export async function shouldAskForPermissions(): Promise<boolean> {
  try {
    const lastCheck = await AsyncStorage.getItem(PERMISSION_CHECK_KEY);
    
    if (!lastCheck) {
      return true; // First time
    }

    const lastCheckDate = new Date(lastCheck);
    const daysSinceLastCheck = Math.floor(
      (Date.now() - lastCheckDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    return daysSinceLastCheck >= DAYS_BEFORE_RECHECK;
  } catch {
    return true;
  }
}

/**
 * Update the last permission check timestamp
 */
export async function updatePermissionCheckTime(): Promise<void> {
  try {
    await AsyncStorage.setItem(PERMISSION_CHECK_KEY, new Date().toISOString());
  } catch (error) {
    console.error('Failed to update permission check time:', error);
  }
}

/**
 * Get current permission statuses
 */
export async function getPermissionStatuses(): Promise<PermissionStatus> {
  let notifications = false;
  try {
    if (Constants.appOwnership !== 'expo') {
      const Notifications = await import('expo-notifications');
      const notificationStatus = await Notifications.getPermissionsAsync();
      notifications = notificationStatus.status === 'granted';
    } else {
      notifications = false;
    }
  } catch {
    notifications = false;
  }
  const locationStatus = await Location.getForegroundPermissionsAsync();
  const mediaStatus = await ImagePicker.getMediaLibraryPermissionsAsync();

  const location = locationStatus.status === 'granted';
  const media = mediaStatus.status === 'granted';

  return {
    notifications,
    location,
    media,
    allGranted: notifications && location && media,
  };
}

/**
 * Request notification permission
 */
export async function requestNotificationPermission(): Promise<boolean> {
  try {
    if (Constants.appOwnership === 'expo') return false;
    const Notifications = await import('expo-notifications');
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

/**
 * Request location permission
 */
export async function requestLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

/**
 * Request media/gallery permission
 */
export async function requestMediaPermission(): Promise<boolean> {
  try {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
}

/**
 * Request all permissions
 */
export async function requestAllPermissions(): Promise<PermissionStatus> {
  const notifications = await requestNotificationPermission();
  const location = await requestLocationPermission();
  const media = await requestMediaPermission();

  await updatePermissionCheckTime();

  return {
    notifications,
    location,
    media,
    allGranted: notifications && location && media,
  };
}

/**
 * Check if any critical permission is missing and we should prompt again
 */
export async function shouldRepromptPermissions(): Promise<boolean> {
  const shouldAsk = await shouldAskForPermissions();
  if (!shouldAsk) return false;

  const statuses = await getPermissionStatuses();
  return !statuses.allGranted;
}

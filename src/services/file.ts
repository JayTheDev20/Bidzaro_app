import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { apiClient } from './api';
import { APP_CONSTANTS } from '@/constants';
import type { FileUploadResponse } from '@/types';

export const fileService = {
  /**
   * Request camera permissions
   */
  async requestCameraPermission(): Promise<boolean> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  },

  /**
   * Request media library permissions
   */
  async requestMediaLibraryPermission(): Promise<boolean> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  },

  /**
   * Pick image from library
   */
  async pickImage(options?: {
    allowsMultiple?: boolean;
    quality?: number;
  }): Promise<ImagePicker.ImagePickerAsset[] | null> {
    const hasPermission = await this.requestMediaLibraryPermission();
    
    if (!hasPermission) {
      throw new Error('Media library permission denied');
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: options?.allowsMultiple ?? false,
      quality: options?.quality ?? 0.8,
      allowsEditing: !options?.allowsMultiple,
      aspect: [4, 3],
    });

    if (result.canceled) {
      return null;
    }

    return result.assets;
  },

  /**
   * Take photo with camera
   */
  async takePhoto(options?: {
    quality?: number;
  }): Promise<ImagePicker.ImagePickerAsset | null> {
    const hasPermission = await this.requestCameraPermission();
    
    if (!hasPermission) {
      throw new Error('Camera permission denied');
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: options?.quality ?? 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (result.canceled) {
      return null;
    }

    return result.assets[0];
  },

  /**
   * Validate file size
   */
  validateFileSize(uri: string, maxSize: number = APP_CONSTANTS.MAX_FILE_SIZE): Promise<boolean> {
    return FileSystem.getInfoAsync(uri).then((info) => {
      if ('size' in info) {
        return info.size <= maxSize;
      }
      return false;
    });
  },

  /**
   * Upload file to server
   */
  async uploadFile(uri: string, type: 'image' | 'document' = 'image'): Promise<FileUploadResponse> {
    // Validate file size
    const isValidSize = await this.validateFileSize(uri);
    if (!isValidSize) {
      throw new Error(`File size exceeds ${APP_CONSTANTS.MAX_FILE_SIZE / 1024 / 1024}MB limit`);
    }

    // Create form data
    const formData = new FormData();
    const filename = uri.split('/').pop() || 'upload';
    const match = /\.(\w+)$/.exec(filename);
    const fileType = match ? `image/${match[1]}` : 'image/jpeg';

    formData.append('file', {
      uri,
      name: filename,
      type: fileType,
    } as any);

    formData.append('type', type);

    // Upload
    const response = await apiClient.post<FileUploadResponse>('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  /**
   * Upload multiple files
   */
  async uploadMultipleFiles(
    uris: string[],
    type: 'image' | 'document' = 'image'
  ): Promise<FileUploadResponse[]> {
    const uploads = uris.map((uri) => this.uploadFile(uri, type));
    return Promise.all(uploads);
  },
};

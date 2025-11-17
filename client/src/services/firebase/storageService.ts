import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './config';

/**
 * Upload an image file to Firebase Storage
 * @param file - The file to upload
 * @param path - The storage path (e.g., 'sponsors/logo.jpg')
 * @returns Promise<string> - The download URL of the uploaded file
 */
export const uploadImage = async (file: File, path: string): Promise<string> => {
  try {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      throw new Error('File must be an image');
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('Image size must be less than 5MB');
    }

    // Create a reference to the file location
    const storageRef = ref(storage, path);

    // Upload the file
    const snapshot = await uploadBytes(storageRef, file);

    // Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);

    return downloadURL;
  } catch (error: any) {
    console.error('Error uploading image:', error);
    throw new Error(error.message || 'Failed to upload image');
  }
};

/**
 * Upload a sponsor logo to Firebase Storage
 * @param file - The logo image file
 * @param sponsorName - The sponsor name (used for file naming)
 * @returns Promise<string> - The download URL of the uploaded logo
 */
export const uploadSponsorLogo = async (file: File, sponsorName: string): Promise<string> => {
  // Sanitize sponsor name for file path
  const sanitizedName = sponsorName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  // Generate unique filename with timestamp
  const timestamp = Date.now();
  const fileExtension = file.name.split('.').pop() || 'jpg';
  const fileName = `${sanitizedName}-${timestamp}.${fileExtension}`;
  const path = `sponsors/${fileName}`;

  return uploadImage(file, path);
};

/**
 * Upload an event image to Firebase Storage
 * @param file - The event image file
 * @param eventName - The event name (used for file naming)
 * @returns Promise<string> - The download URL of the uploaded image
 */
export const uploadEventImage = async (file: File, eventName: string): Promise<string> => {
  // Sanitize event name for file path
  const sanitizedName = eventName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  // Generate unique filename with timestamp
  const timestamp = Date.now();
  const fileExtension = file.name.split('.').pop() || 'jpg';
  const fileName = `${sanitizedName}-${timestamp}.${fileExtension}`;
  const path = `events/${fileName}`;

  return uploadImage(file, path);
};


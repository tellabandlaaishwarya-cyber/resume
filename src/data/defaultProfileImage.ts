// Default profile photo representation and customizer configuration for Tellabandla Aishwarya
export const DEFAULT_PROFILE_IMAGE = {
  name: "Tellabandla Aishwarya",
  caption: "B.Tech in Artificial Intelligence & Data Science",
  role: "Aspiring Software Engineer",
  institution: "Ashoka Women's Engineering College",
  defaultCropBottomPercent: 30,
  defaultZoom: 105,
  defaultOffsetY: 0
};

// Storage keys
export const PROFILE_IMAGE_STORAGE_KEY = 'portfolio_custom_profile_image';
export const PROFILE_CROP_STORAGE_KEY = 'portfolio_custom_profile_crop';
export const PROFILE_ZOOM_STORAGE_KEY = 'portfolio_custom_profile_zoom';

export function getStoredProfileImage(): string | null {
  try {
    return localStorage.getItem(PROFILE_IMAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredProfileImage(dataUrl: string): void {
  try {
    localStorage.setItem(PROFILE_IMAGE_STORAGE_KEY, dataUrl);
  } catch (err) {
    console.error('Error storing profile image:', err);
  }
}

export function getStoredCropBottom(): number {
  try {
    const val = localStorage.getItem(PROFILE_CROP_STORAGE_KEY);
    if (val !== null) return parseInt(val, 10);
    return 30; // default 30% bottom crop as requested
  } catch {
    return 30;
  }
}

export function setStoredCropBottom(percent: number): void {
  try {
    localStorage.setItem(PROFILE_CROP_STORAGE_KEY, percent.toString());
  } catch (err) {
    console.error('Error saving crop setting:', err);
  }
}

export function getStoredZoom(): number {
  try {
    const val = localStorage.getItem(PROFILE_ZOOM_STORAGE_KEY);
    if (val !== null) return parseInt(val, 10);
    return 105;
  } catch {
    return 105;
  }
}

export function setStoredZoom(zoom: number): void {
  try {
    localStorage.setItem(PROFILE_ZOOM_STORAGE_KEY, zoom.toString());
  } catch (err) {
    console.error('Error saving zoom setting:', err);
  }
}


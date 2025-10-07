// Helper function to get localized messages
export const t = (key: string, substitutions?: string | string[]): string => {
  if (typeof chrome !== 'undefined' && chrome.i18n) {
    return chrome.i18n.getMessage(key, substitutions)
  }
  // Fallback for development environment
  return key
}
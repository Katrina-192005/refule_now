/**
 * Clear all authentication data from localStorage
 * Use this when you want to ensure a clean state
 */
export const clearAuthData = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
  console.log('Authentication data cleared');
};

// Auto-clear on first load to prevent auto-login issue
if (typeof window !== 'undefined') {
  const hasCleared = sessionStorage.getItem('authCleared');
  if (!hasCleared) {
    clearAuthData();
    sessionStorage.setItem('authCleared', 'true');
  }
}

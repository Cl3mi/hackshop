const getBackendUrl = () => {
      return import.meta.env.VITE_BACKEND_URL || 'http://api.clxmi.com';
  };
  
  // Export the backend URL
  export const backendUrl = getBackendUrl();
  

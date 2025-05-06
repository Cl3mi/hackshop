const getBackendUrl = () => {
    const currentHost = window.location.hostname;
  
    // If the frontend is accessed via hackshop.clxmi.com, use the API URL
    if (currentHost === 'hackshop.clxmi.com') {
      return 'https://api.clxmi.com';
    } 
  
    // Otherwise, use localhost for development
    return 'http://localhost:3000';
  };
  
  // Export the backend URL
  export const backendUrl = getBackendUrl();
  
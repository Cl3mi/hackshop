export const isUserLoggedIn = () => {
    return localStorage.getItem('user') !== null;
  };
  
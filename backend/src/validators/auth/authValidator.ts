export const validatePassword = (password: string): boolean => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/;
    return passwordRegex.test(password);
  };
  
  export const validateUsername = (username: string): boolean => {
    const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{2,20}$/;
    return usernameRegex.test(username);
  };
  
  export const validateEmail = (email: string): boolean => {
    const emailRegex =
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    return emailRegex.test(email);
  };
  
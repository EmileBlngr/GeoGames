import { UserRepository } from "../../repositories/UserRepository";

const userRepository = new UserRepository();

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
  const emailRegex = /^[^@\s]+@[^@\s]+$/;
  return emailRegex.test(email);
};

export const validateEmailNotUsed = async (email: string): Promise<void> => {
  const existingUser = await userRepository.findByEmail(email.toLowerCase());
  if (existingUser) {
    throw new Error(`Email "${email}" is already in use.`);
  }
};

export const validateUsernameNotUsed = async (
  username: string
): Promise<void> => {
  const existingUser = await userRepository.findByUsername(username);
  if (existingUser) {
    throw new Error(`Username "${username}" is already taken.`);
  }
};

export const validateSignUp = async (
  email: string,
  password: string
): Promise<void> => {
  if (!validateEmail(email)) {
    throw new Error("Invalid email format.");
  }

  if (!validatePassword(password)) {
    throw new Error(
      "Invalid password. Must contain 8-64 characters, including one uppercase, one lowercase, one number, and one special character."
    );
  }

  await validateEmailNotUsed(email);
};

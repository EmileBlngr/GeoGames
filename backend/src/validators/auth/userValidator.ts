import { UserRepository } from "../../repositories/UserRepository";

const userRepository = new UserRepository();

export const validateUsername = (username: string): boolean => {
  const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{2,20}$/;
  return usernameRegex.test(username);
};

export const validateUsernameNotUsed = async (
  userId: string,
  username: string
): Promise<void> => {
  const existingUser = await userRepository.findByUsername(username);
  if (existingUser && existingUser.id != userId) {
    throw new Error(`Username "${username}" is already taken.`);
  }
};

export const validateCompleteProfile = async (
  userId: string,
  username: string
): Promise<void> => {
  if (!validateUsername(username)) {
    throw new Error(
      "Invalid username. Must contain 2-20 characters, including at least one letter, and only letters, numbers, dashes, or underscores."
    );
  }
  await validateUsernameNotUsed(userId, username);
};

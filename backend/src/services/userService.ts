import { convertToUserDto } from '../dto/converters/userConverter';
import { convertToUserProfileDto } from '../dto/converters/userProfileConverter';
import User from '../models/user/User'; 
import { validateCompleteProfile } from '../validators/auth/userValidator';

export class UserService {
  async completeProfile(userId: string, avatarColor: string, country: string, username: string) {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('UserNotFound');
    }

    try { await validateCompleteProfile(userId, username) } 
    catch (error) { throw error }   

    user.avatarColor = avatarColor;
    user.country = country;
    user.username = username;
    const savedUser = await user.save();  
    const userDto = convertToUserDto(savedUser);
    
    return { user: userDto };  
  }

  async seeProfile(username: string) {
    const user = await User.findOne({ username });
    if (!user) {
      throw new Error('UserNotFound');
    }

    return convertToUserProfileDto(user);
  }
}
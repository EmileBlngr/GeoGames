import { convertToUserDto } from '../dto/converters/userConverter';
import User from '../models/user/User'; 

export class UserService {
  async completeProfile(userId: string, avatarColor: string, country: string) {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('UserNotFound');
    }

    user.avatarColor = avatarColor;
    user.country = country;

    const savedUser = await user.save();  
    const userDto = convertToUserDto(savedUser);
    
    return { user: userDto };  }
}
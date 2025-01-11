import User from '../models/user/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { convertToUserDto } from '../dto/converters/userConverter';
import dotenv from 'dotenv';

dotenv.config();
export class AuthService {
  private JWT_SECRET: string = process.env.JWT_SECRET || 'error-key';
  public async signIn(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }
  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }

    // Update last login date
    user.lastLoginDate = new Date();
    await user.save()
    const userDto = convertToUserDto(user);
    const token = jwt.sign({ id: user._id, roles: user.roles }, this.JWT_SECRET, { expiresIn: '1h' });
  
    return { token, user: userDto };
  }

  public async signUp(username: string, email: string, password: string) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already in use');
    }
  
    const hashedPassword = await bcrypt.hash(password, 10);
  
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });
  
    const savedUser = await newUser.save();
  
    const userDto = convertToUserDto(savedUser);
  
    const token = jwt.sign(
      { id: newUser._id, roles: newUser.roles },
      this.JWT_SECRET,
      { expiresIn: '1h'  }
    );
  
    return { token, user: userDto };
  }
}

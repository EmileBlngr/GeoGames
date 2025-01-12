import User from '../models/user/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { convertToUserDto } from '../dto/converters/userConverter';
import dotenv from 'dotenv';
import { validateUsername, validateEmail, validatePassword } from '../validators/auth/authValidator';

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
    if (!validateUsername(username)) {
      throw new Error('Invalid username. Must contain 2-20 characters, including at least one letter, and only letters, numbers, dashes, or underscores.');
    }
  
    if (!validateEmail(email)) {
      throw new Error('Invalid email format.');
    }
  
    if (!validatePassword(password)) {
      throw new Error('Invalid password. Must contain 8-64 characters, including one uppercase, one lowercase, one number, and one special character.');
    }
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

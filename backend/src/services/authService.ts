import { UserRepository } from "../repositories/UserRepository";
import User from "../models/user/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { convertToUserDto } from "../dto/converters/userConverter";
import dotenv from "dotenv";
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateSignUp,
} from "../validators/auth/authValidator";
import axios from "axios";

dotenv.config();
export class AuthService {
  private userRepository: UserRepository;
  private JWT_SECRET: string = process.env.JWT_SECRET || "error-key";
  constructor() {
    this.userRepository = new UserRepository();
  }
  //#region public methods
  //#region sign in
  //Doesn't apply to google login
  public async signIn(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    if (user.isGoogleLogin) {
      throw new Error(
        "This user has signed in with Google. Please use Google login."
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    // Update last login date
    user.lastLoginDate = new Date();
    await user.save();
    const userDto = convertToUserDto(user);
    const token = jwt.sign(
      { id: user._id, roles: user.roles },
      this.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return { token, user: userDto };
  }
  //#endregion

  //#region sign up
  //Doesn't apply to google sign up
  public async signUp(email: string, password: string) {
    try {
      await validateSignUp(email, password);
    } catch (error) {
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await this.userRepository.create({
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    const userDto = convertToUserDto(savedUser);

    const token = jwt.sign(
      { id: newUser._id, roles: newUser.roles },
      this.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return { token, user: userDto };
  }
  //#endregion

  //#region login google
  //Used in login and register for google accounts
  public async loginGoogle(googleToken: string) {
    try {
      const googleData = await this.verifyGoogleToken(googleToken);

      let user = await this.userRepository.findByEmail(googleData.email);

      //User exists -> Sign in
      if (user) {
        user.isGoogleLogin = true;
        await user.save();

        const userDto = convertToUserDto(user);
        const token = jwt.sign(
          { id: user._id, roles: user.roles },
          this.JWT_SECRET,
          { expiresIn: "1h" }
        );
        return { token, user: userDto };
      }

      //User doesn't exist -> Sign up
      // const uniqueUsername = await this.generateUniqueUsername(googleData.given_name);

      const newUser = await this.userRepository.create({
        // username: uniqueUsername,
        email: googleData.email,
        isGoogleLogin: true,
      });

      const savedUser = await newUser.save();

      const userDto = convertToUserDto(savedUser);
      const token = jwt.sign(
        { id: savedUser._id, roles: savedUser.roles },
        this.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return { token, user: userDto };
    } catch (err: any) {
      throw new Error("Google login failed: " + err.message);
    }
  }
  //#endregion
  //#endregion
  //#region private methods
  private async verifyGoogleToken(googleToken: string) {
    try {
      const response = await axios.post(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${googleToken}`
      );
      return response.data;
    } catch (err: any) {
      throw new Error("Google token verification failed: " + err.message);
    }
  }

  private async generateUniqueUsername(baseUsername: string): Promise<string> {
    let username = baseUsername;
    let suffix = 1;

    while (await this.userRepository.findByUsername(username)) {
      username = `${baseUsername}${suffix}`;
      suffix++;
    }

    return username;
  }
  //#endregion
}

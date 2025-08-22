import User, { IUser } from '../models/user/User';
import { GenericRepository } from './GenericRepository';

export class AuthRepository extends GenericRepository<IUser> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return this.findOne({ email });
  }

  async findByUsername(username: string): Promise<IUser | null> {
    return this.findOne({ username });
  }
}
  
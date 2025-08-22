import User, { IUser } from '../models/user/User';
import { GenericRepository } from './GenericRepository';

export class UserRepository extends GenericRepository<IUser> {
  constructor() {
    super(User);
  }

  async findById(userId: string): Promise<IUser | null> {
  return this.model.findById(userId).exec();
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return this.findOne({ email });
  }

  async findByUsername(username: string): Promise<IUser | null> {
    return this.findOne({ username });
  }
}
  
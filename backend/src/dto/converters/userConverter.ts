import { UserRolesEnum } from '../../models/user/Enums';
import { IUserDTO } from '../dtos/user/IUserDTO';

export const convertToUserDto = (user: any): IUserDTO => {
  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    roles: user.roles as UserRolesEnum,
    avatarColor: user.avatarColor,
    country: user.country,
    registrationDate: user.createdAt
  };
};

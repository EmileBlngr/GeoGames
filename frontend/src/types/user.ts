/* eslint-disable no-unused-vars */
export interface IUser {
  id: string;
  username: string;
  email: string;
  roles: UserRolesEnum[];
  avatarColor: string;
  country: string;
  registrationDate: Date;
}

export enum UserRolesEnum {
  Admin = 1,
  Player = 2
}

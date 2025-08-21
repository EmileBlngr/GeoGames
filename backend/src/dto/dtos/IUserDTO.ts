import { UserRolesEnum } from "../../models/user/Enums";

export interface IUserDTO {
    id: string;
    username: string;
    email: string;
    roles: UserRolesEnum;
    avatarColor: string;
    country: string;
    registrationDate: Date;
  }

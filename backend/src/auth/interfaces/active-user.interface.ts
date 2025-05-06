import { RoleType } from '../enums/role-type.enum';

export interface ActiveUserInterface {
  id: number;
  email: string;
  role: RoleType;
}

import { Injectable } from '@nestjs/common';
import { ProfileDto } from './profile.dto';

export interface Role {
  id: number;
  role: string;
}

@Injectable()
export class ProfileService {
  private roles: Role[] = [
    { id: 1, role: 'Admin' },
    { id: 2, role: 'User' },
    { id: 3, role: 'Manager' },
  ];
  private profile: ProfileDto = {
    name: 'John Doe',
    email: 'john@example.com',
    roleId: 1,
    description: '',
  };

  getProfile(): ProfileDto {
    return this.profile;
  }

  getRoles(): Role[] {
    return this.roles;
  }

  updateProfile(newProfile: ProfileDto): ProfileDto {
    this.profile = newProfile;
    return this.profile;
  }
}

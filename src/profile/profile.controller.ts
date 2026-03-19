import { Controller, Get, Put, Body } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileDto } from './profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  getProfile(): ProfileDto {
    return this.profileService.getProfile();
  }

  @Get('roles')
  getRoles() {
    return this.profileService.getRoles();
  }

  @Put()
  updateProfile(@Body() body: ProfileDto): ProfileDto {
    return this.profileService.updateProfile(body);
  }
}

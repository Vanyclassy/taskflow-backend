import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  ValidateIf,
  IsString,
} from 'class-validator';

export class ProfileDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsNumber()
  roleId: number;

  @ValidateIf((o: ProfileDto) => o.roleId === 2)
  @IsNotEmpty()
  @IsString()
  description?: string;
}

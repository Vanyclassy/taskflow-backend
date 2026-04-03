import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  private mockUser = {
    email: 'test@test.com',
    password: '123456',
  };

  login(email: string, password: string) {
    if (email !== this.mockUser.email || password !== this.mockUser.password) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    // фейковый токен
    return {
      access_token: 'fake-jwt-token',
    };
  }
}

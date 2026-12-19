import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { hash } from 'bcryptjs';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './schemas/user.schema.js';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async register(dto: CreateUserDto) {
    const { password, ...details } = dto;

    // stop two accounts with the same email
    if (await this.userModel.exists({ email: details.email })) {
      throw new ConflictException('Email already registered');
    }

    const user = await this.userModel.create({
      ...details,
      passwordHash: await hash(password, 10),
    });

    // send the user back without the password
    const { passwordHash, ...result } = user.toObject();
    return result;
  }
}

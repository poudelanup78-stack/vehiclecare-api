import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  fullName!: string;

  @Prop({ required: true, unique: true })
  email!: string;

  @Prop({ required: true })
  phone!: string;

  @Prop({ required: true })
  passwordHash!: string;

  @Prop({ type: String, enum: ['owner', 'admin'], default: 'owner' })
  role!: string;

  @Prop({ type: String, enum: ['active', 'suspended'], default: 'active' })
  status!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

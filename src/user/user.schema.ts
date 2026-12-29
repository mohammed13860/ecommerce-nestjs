
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({timestamps: true})
export class User {
  @Prop({ 
      required: [true, 'Name is required'],
      type: String, 
      minlength: [3, 'Name must be at least 3 characters long'], 
      maxlength: [30, 'Name cannot exceed 30 characters'],
      trim: true})
  name: string;
  @Prop({ 
    required: [true, 'Email is required'], 
    type: String, 
    minlength: [3, 'Email must be at least 3 characters long'], 
    maxlength: [100, 'Email cannot exceed 100 characters'],
    trim: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, 'Email must be a valid email address']})
  email: string;
  
  @Prop({ 
    required: [true, 'Password is required'], 
    type: String, 
    minlength: [6, 'Password must be at least 6 characters long'], 
    maxlength: [100, 'Password cannot exceed 100 characters'],
    trim: true})
  password: string;

  @Prop({
    required: [true, 'Role is required'],
    type: String,
    enum: ['user', 'admin'],
  })
  role: string;

  @Prop({
    required: false,
    type: String,
  })
  avatar: string;

  @Prop({
    required: false,
    type: Number,
  })
  age: number; 

  @Prop({
    required: false,
    type: String,
  })
  phone: string;

  @Prop({
    required: false,
    type: String,
  })
  address: string;

  @Prop({
    required: false,
    enum: ['true', 'false'],
    default: 'true',
    type: Boolean,
  })
  active: boolean;

  @Prop({
    required: false,
    type: String,
  })
  verification_code: string;
  
  @Prop({
    required: false,
    type: String,
    enum: ['male', 'female'],
  })
  gender: string;
  

   
 
}

export const UserSchema = SchemaFactory.createForClass(User);

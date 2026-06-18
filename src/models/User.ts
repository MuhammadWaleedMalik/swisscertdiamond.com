import mongoose, { Schema, Document, models, model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: 'user' | 'admin';
  package: 'none' | 'basic' | 'standard' | 'premium';
  packageStatus: 'active' | 'suspended';
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    experience: { type: String, default: '' },
    age: { type: Number, default: 0 },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    package: { type: String, enum: ['none', 'basic', 'standard', 'premium'], default: 'none' },
    packageStatus: { type: String, enum: ['active', 'suspended'], default: 'active' },
  },
  { timestamps: true }
);

const User = models.User || model<IUser>('User', UserSchema);
export default User;

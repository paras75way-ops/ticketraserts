import mongoose, { Document, Schema } from 'mongoose';

/**
 * Roles in the system
 */
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  SOLVER = 'solver',
}

/**
 * User interface with mongoose document
 */
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;

}

/**
 * User schema
 */
const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      select: false, // 🔐 never return password by default
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

 
  },
  {
    timestamps: true,
  }
);

/**
 * User model
 */
const User = mongoose.model<IUser>('User', userSchema);

export default User;
import { IUser } from "../../interfaces";
import { AppError } from "../../utils/errors";
import httpStatus from "http-status-codes"
import { User } from "./UserModel";
import { authService } from "../auth/AuthService";
// import UserModel from "./UserModel";

export class UserService {
    async register(userData: Partial<IUser>): Promise<IUser> {
        const { email, password, name } = userData;

        if (!email || !password || !name) {
            throw new AppError(400, 'Email, password, and name are required')
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new AppError(409, 'Email already exists');
        }

        const hashedPassword = await authService.hashPassword(password);

        const user = new User({
            email,
            password: hashedPassword,
            name,
        });

        await user.save();

        const { password: _, ...userWithoutPassword } = user.toObject();
        // console.log(userWithoutPassword);
        return {
            ...userWithoutPassword,
            _id: user._id.toString(),
        } as unknown as IUser
    }

    async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            throw new AppError(401, 'Invalid email or password');
        }

        const isPasswordValid = await authService.comparePassword(
            password,
            user.password as string
        );
        if (!isPasswordValid) {
            throw new AppError(401, 'Invalid email or password');
        }

        const token = authService.generateToken({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
        });

        const { password: _, ...userWithoutPassword } = user.toObject();
        return {
            user: {
                ...userWithoutPassword,
                _id: user._id.toString(),
            } as unknown as IUser,
            token,
        };
    }

    async getUserById(userId: string): Promise<IUser> {
        const user = await User.findById(userId);
        if (!user) {
            throw new AppError(401, 'User not found');
        }
        return user.toObject() as IUser;
    }

    async updateUser(userId: string, updateData: Partial<IUser>): Promise<IUser> {
        const { password, ...safeData } = updateData;

        const user = await User.findByIdAndUpdate(
            userId,
            safeData,
            { new: true, runValidators: true }
        );

        if (!user) {
            throw new AppError(401, 'User not found');
        }

        return user.toObject() as IUser;
    }

}

export const userService = new UserService();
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
        console.log(userWithoutPassword);
        return {
            ...userWithoutPassword,
            _id: user._id.toString(),
        } as unknown as IUser
    }
}

export const userService = new UserService();
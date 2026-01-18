import { Request, Response } from 'express';
import { asyncHandler } from "../../middlewares/errorHandler";
import { userService } from '../user/UserService';
import { authService } from './AuthService';
import { IApiResponse, IUser } from '../../interfaces';
import { AuthRequest } from '../../middlewares/auth';


export class AuthController {
    register = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { email, password, name } = req.body;

            const user = await userService.register({ email, password, name });

            const token = authService.generateToken({
                userId: (user as any)._id?.toString() || '',
                email: user.email,
                role: user.role,
            })

            const response: IApiResponse<{ user: IUser; token: string }> = {
                success: true,
                message: 'User registered successfully',
                data: { user, token },
            };

            res.status(201).json(response);
        }
    );

    login = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { email, password } = req.body;

            const { user, token } = await userService.login(email, password);

            const response: IApiResponse<{
                user: IUser;
                token: string;
            }> = {
                success: true,
                message: 'Login successful',
                data: { user, token },
            };

            res.status(200).json(response);
        }
    );

    getProfile = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const user = await userService.getUserById(req.user!.userId);

            const response: IApiResponse<IUser> = {
                success: true,
                message: 'Profile retrieved successfully',
                data: user,
            };

            res.status(200).json(response);
        }
    );

    updateProfile = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const updatedUser = await userService.updateUser(
                req.user!.userId,
                req.body
            );

            const response: IApiResponse<IUser> = {
                success: true,
                message: 'Profile updated successfully',
                data: updatedUser,
            };

            res.status(200).json(response);
        }
    );
}

export const authController = new AuthController();
import { Request, Response } from 'express';
import { asyncHandler } from "../../middlewares/errorHandler";
import { userService } from '../user/UserService';


export class AuthController {
    register = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { email, password, name } = req.body;

            const user = await userService.register({ email, password, name });
        }
    )
}
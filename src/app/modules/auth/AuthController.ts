import { Request, Response } from 'express';
import { asyncHandler } from "../../middlewares/errorHandler";


export class AuthController {
    register = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { email, password, name } = req.body;

            const user =await 
        }
    )
}
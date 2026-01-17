import { IApiResponse } from "../../interfaces";
import { Request, Response } from 'express';
import { asyncHandler } from "../../middlewares/errorHandler";
import { paymentService } from "./PaymentService";
import { AuthRequest } from "../../middlewares/auth";

export class PaymentController {
    createCheckoutSession = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { items } = req.body;

            const checkoutUrl = await paymentService.createCheckoutSession(
                items,
                req.user!.userId
            );

            const response: IApiResponse<{ url: string }> = {
                success: true,
                message: 'Checkout session created successfully',
                data: { url: checkoutUrl },
            };

            res.status(200).json(response);
        }
    );
}

export const paymentController = new PaymentController();
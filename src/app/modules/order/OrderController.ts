import { IApiResponse, IOrder } from "../../interfaces";
import { Request, Response } from 'express';
import { AuthRequest } from "../../middlewares/auth";
import { asyncHandler } from "../../middlewares/errorHandler";
import { orderService } from "./OrderService";

export class OrderController {
    create = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { items } = req.body;
            const order = await orderService.createOrder(req.user!.userId, items);

            const response: IApiResponse<IOrder> = {
                success: true,
                message: 'Order created successfully',
                data: order,
            };

            res.status(201).json(response);
        }
    );

    getUserOrders = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const orders = await orderService.getUserOrders(req.user!.userId);

            const response: IApiResponse<IOrder[]> = {
                success: true,
                message: 'Orders retrieved successfully',
                data: orders,
            };

            res.status(200).json(response);
        }
    );
}

export const orderController = new OrderController;
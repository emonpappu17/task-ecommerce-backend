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

    getById = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            const order = await orderService.getOrderById(id as string);

            const response: IApiResponse<IOrder> = {
                success: true,
                message: 'Order retrieved successfully',
                data: order,
            };

            res.status(200).json(response);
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

    getAll = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const orders = await orderService.getAllOrders();

            const response: IApiResponse<IOrder[]> = {
                success: true,
                message: 'Orders retrieved successfully',
                data: orders,
            };

            res.status(200).json(response);
        }
    );

    initiatePayment = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { orderId } = req.body;
            const clientSecret = await orderService.initiatePayment(orderId);

            const response: IApiResponse<{ clientSecret: string }> = {
                success: true,
                message: 'Payment initiated successfully',
                data: { clientSecret },
            };

            res.status(200).json(response);
        }
    );

    updateStatus = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            const { status } = req.body;
            const order = await orderService.updateOrderStatus(id as string, status);

            const response: IApiResponse<IOrder> = {
                success: true,
                message: 'Order status updated successfully',
                data: order,
            };

            res.status(200).json(response);
        }
    );

    cancel = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            const order = await orderService.cancelOrder(id as string);

            const response: IApiResponse<IOrder> = {
                success: true,
                message: 'Order cancelled successfully',
                data: order,
            };

            res.status(200).json(response);
        }
    );
}

export const orderController = new OrderController;
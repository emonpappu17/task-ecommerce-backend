import { IApiResponse, IProduct } from "../../interfaces";
import { Request, Response } from 'express';
import { AuthRequest } from "../../middlewares/auth";
import { asyncHandler } from "../../middlewares/errorHandler";
import { productService } from "./ProductService";

export class ProductController {
    create = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const product = await productService.createProduct(req.body);

            const response: IApiResponse<IProduct> = {
                success: true,
                message: 'Product created successfully',
                data: product,
            };

            res.status(201).json(response);
        }
    );
}


export const productController = new ProductController();
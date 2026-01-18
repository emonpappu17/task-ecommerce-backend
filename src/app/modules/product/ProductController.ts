import { IApiResponse, IProduct } from "../../interfaces";
import { Request, Response } from 'express';
import { AuthRequest } from "../../middlewares/auth";
import { asyncHandler } from "../../middlewares/errorHandler";
import { productService } from "./ProductService";

export class ProductController {
    getAll = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const products = await productService.getAllProducts();

            const response: IApiResponse<IProduct[]> = {
                success: true,
                message: 'Products retrieved successfully',
                data: products,
            };

            res.status(200).json(response);
        }
    );

    getById = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            const product = await productService.getProductById(id as string);

            const response: IApiResponse<IProduct> = {
                success: true,
                message: 'Product retrieved successfully',
                data: product,
            };

            res.status(200).json(response);
        }
    );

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

    update = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            const product = await productService.updateProduct(id as string, req.body);

            const response: IApiResponse<IProduct> = {
                success: true,
                message: 'Product updated successfully',
                data: product,
            };

            res.status(200).json(response);
        }
    );

    delete = asyncHandler(
        async (
            req: AuthRequest,
            res: Response
        ): Promise<void> => {
            const { id } = req.params;
            await productService.deleteProduct(id as string);

            const response: IApiResponse<null> = {
                success: true,
                message: 'Product deleted successfully',
            };

            res.status(200).json(response);
        }
    );

    getByCategory = asyncHandler(
        async (
            req: Request,
            res: Response
        ): Promise<void> => {
            const { category } = req.params;
            const products = await productService.getProductsByCategory(category as string);

            const response: IApiResponse<IProduct[]> = {
                success: true,
                message: 'Products retrieved successfully',
                data: products,
            };

            res.status(200).json(response);
        }
    );
}


export const productController = new ProductController();
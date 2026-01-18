import { IProduct } from "../../interfaces";
import { AppError } from "../../utils/errors";
import { Product } from "./ProductModel";

export class ProductService {
    async getAllProducts(): Promise<IProduct[]> {
        const products = await Product.find({ isActive: true });
        return products
        // return products.map((product) => product.toObject() as IProduct);
    }

    async getProductById(productId: string): Promise<IProduct> {
        const product = await Product.findById(productId);
        if (!product) {
            throw new AppError(400, 'Product not found');
        }
        return product as IProduct;
        // return product.toObject() as IProduct;
    }

    async createProduct(productData: Partial<IProduct>): Promise<IProduct> {
        const { name, description, price, stock } = productData;

        if (!name || !description || price === undefined || stock === undefined) {
            throw new AppError(400, 'Required fields: name, description, price, stock');
        }

        const product = new Product(productData);
        await product.save();
        // console.log(product);
        return product.toObject() as IProduct;
    }

    async updateProduct(
        productId: string,
        updateData: Partial<IProduct>
    ): Promise<IProduct> {
        const product = await Product.findByIdAndUpdate(
            productId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!product) {
            throw new AppError(404, 'Product not found');
        }

        return product.toObject() as IProduct;
    }

    async deleteProduct(productId: string): Promise<void> {
        const product = await Product.findByIdAndUpdate(
            productId,
            { isActive: false },
            { new: true }
        );

        if (!product) {
            throw new AppError(404, 'Product not found');
        }
    }

    async getProductsByCategory(category: string): Promise<IProduct[]> {
        const products = await Product.find({ category, isActive: true });
        return products.map((product) => product.toObject() as IProduct);
    }
}

export const productService = new ProductService();